package com.kamalyojana.backend;

import static org.hamcrest.Matchers.greaterThanOrEqualTo;
import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.hamcrest.Matchers.notNullValue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.kamalyojana.backend.dto.AuthLoginRequest;
import com.kamalyojana.backend.dto.AuthRegisterRequest;
import com.kamalyojana.backend.dto.CategoryRequest;
import com.kamalyojana.backend.dto.SavedSchemeRequest;
import com.kamalyojana.backend.dto.SchemeRequest;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class ApiIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void healthAndCorsEndpointsWork() throws Exception {
        mockMvc.perform(get("/api/v1/health")
                        .header("Origin", "http://localhost:5173"))
                .andExpect(status().isOk())
                .andExpect(header().string("Access-Control-Allow-Origin", "http://localhost:5173"))
                .andExpect(jsonPath("$.status", is("UP")))
                .andExpect(jsonPath("$.independentPlatform", is(true)));
    }

    @Test
    void categoriesAndSchemesPublicApisAndFilteringWork() throws Exception {
        mockMvc.perform(get("/api/v1/categories"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(5))));

        mockMvc.perform(get("/api/v1/categories/farmer"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.slug", is("farmer")));

        mockMvc.perform(get("/api/v1/categories/unknown-slug"))
                .andExpect(status().isNotFound());

        mockMvc.perform(get("/api/v1/schemes"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(7))));

        mockMvc.perform(get("/api/v1/schemes/pm-kisan"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.officialDomain", is("pmkisan.gov.in")))
                .andExpect(jsonPath("$.verified", is(true)));

        mockMvc.perform(get("/api/v1/schemes/search")
                        .param("q", "scholarship")
                        .param("state", "Uttar Pradesh")
                        .param("verifiedOnly", "true"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].slug", is("up-scholarship")));
    }

    @Test
    void authValidationRegistrationLoginAndSavedSchemesFlow() throws Exception {
        // Validation error check
        AuthRegisterRequest invalidReq = new AuthRegisterRequest("", "not-an-email", "123", null, null, "fr");
        mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidReq)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.validationErrors.email", notNullValue()))
                .andExpect(jsonPath("$.validationErrors.password", notNullValue()));

        // Register citizen
        String citizenEmail = "citizen.up@example.com";
        AuthRegisterRequest regReq = new AuthRegisterRequest(
                "Aarav Verma", citizenEmail, "StrongPass123!", "Uttar Pradesh", "Student", "hi");
        MvcResult regResult = mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(regReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.token", notNullValue()))
                .andExpect(jsonPath("$.user.email", is(citizenEmail)))
                .andReturn();

        // Duplicate email check
        mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(regReq)))
                .andExpect(status().isConflict());

        // Wrong password check
        AuthLoginRequest badLogin = new AuthLoginRequest(citizenEmail, "WrongPassword!");
        mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(badLogin)))
                .andExpect(status().isUnauthorized());

        // Valid login
        AuthLoginRequest goodLogin = new AuthLoginRequest(citizenEmail, "StrongPass123!");
        MvcResult loginResult = mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(goodLogin)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token", notNullValue()))
                .andReturn();

        String userToken = objectMapper.readTree(loginResult.getResponse().getContentAsString())
                .get("token").asText();

        // Unauthenticated saved-schemes rejected
        mockMvc.perform(get("/api/v1/saved-schemes"))
                .andExpect(status().isUnauthorized());

        // Authenticated /me
        mockMvc.perform(get("/api/v1/auth/me")
                        .header("Authorization", "Bearer " + userToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email", is(citizenEmail)));

        // Lookup scheme id
        MvcResult schemeRes = mockMvc.perform(get("/api/v1/schemes/pm-kisan")).andReturn();
        long schemeId = objectMapper.readTree(schemeRes.getResponse().getContentAsString()).get("id").asLong();

        // Save scheme
        SavedSchemeRequest saveReq = new SavedSchemeRequest(schemeId, "Check DBT status before applying");
        mockMvc.perform(post("/api/v1/saved-schemes")
                        .header("Authorization", "Bearer " + userToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(saveReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.scheme.slug", is("pm-kisan")));

        // List saved schemes
        mockMvc.perform(get("/api/v1/saved-schemes")
                        .header("Authorization", "Bearer " + userToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)));

        // Remove saved scheme
        mockMvc.perform(delete("/api/v1/saved-schemes/" + schemeId)
                        .header("Authorization", "Bearer " + userToken))
                .andExpect(status().isNoContent());

        // Non-admin user blocked from admin dashboard
        mockMvc.perform(get("/api/v1/admin/dashboard")
                        .header("Authorization", "Bearer " + userToken))
                .andExpect(status().isForbidden());
    }

    @Test
    void adminDashboardAndCrudApisWorkForAdminRole() throws Exception {
        AuthLoginRequest adminLogin = new AuthLoginRequest("admin@kamalyojana.test", "AdminTestPassword123!");
        MvcResult adminRes = mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(adminLogin)))
                .andExpect(status().isOk())
                .andReturn();

        String adminToken = objectMapper.readTree(adminRes.getResponse().getContentAsString())
                .get("token").asText();

        // Dashboard analytics
        mockMvc.perform(get("/api/v1/admin/dashboard")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalActiveSchemes", greaterThanOrEqualTo(7)));

        // Create category
        CategoryRequest catReq = new CategoryRequest(
                "employment-test", "Employment Test", "रोजगार परीक्षण",
                "Employment portals", "रोजगार पोर्टल", 10, true);
        MvcResult catRes = mockMvc.perform(post("/api/v1/admin/categories")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(catReq)))
                .andExpect(status().isCreated())
                .andReturn();
        long catId = objectMapper.readTree(catRes.getResponse().getContentAsString()).get("id").asLong();

        // Create scheme
        SchemeRequest schemeReq = new SchemeRequest(
                "up-sewayojan-guide",
                "UP Sewayojan Registration",
                "यूपी सेवायोजन पंजीकरण",
                "Official employment exchange registration in Uttar Pradesh.",
                "उत्तर प्रदेश में आधिकारिक रोजगार पंजीकरण सेवा।",
                "Job seeker registration and Rojgar Mela alerts.",
                "रोजगार मेला सूचना एवं पंजीकरण सुविधा।",
                "Residents seeking employment registration in Uttar Pradesh.",
                "उत्तर प्रदेश में रोजगार पंजीकरण के इच्छुक नागरिक।",
                "Register online at sewayojan.up.nic.in.",
                "sewayojan.up.nic.in पर ऑनलाइन पंजीकरण करें।",
                "Aadhaar Card, Educational Certificates",
                "Uttar Pradesh",
                "18+ Years",
                "All Income Groups",
                "All",
                "https://sewayojan.up.nic.in/",
                "Department of Training & Employment, Govt. of Uttar Pradesh",
                catId,
                false,
                true
        );

        MvcResult createdSchemeRes = mockMvc.perform(post("/api/v1/admin/schemes")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(schemeReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.officialDomain", is("sewayojan.up.nic.in")))
                .andExpect(jsonPath("$.verified", is(false)))
                .andReturn();

        JsonNode createdNode = objectMapper.readTree(createdSchemeRes.getResponse().getContentAsString());
        long createdSchemeId = createdNode.get("id").asLong();

        // Verify URL
        mockMvc.perform(patch("/api/v1/admin/schemes/" + createdSchemeId + "/verify")
                        .param("verified", "true")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.verified", is(true)))
                .andExpect(jsonPath("$.lastVerifiedAt", notNullValue()));

        // Update scheme
        SchemeRequest updateReq = new SchemeRequest(
                "up-sewayojan-guide",
                "UP Sewayojan Employment Portal",
                "यूपी सेवायोजन रोजगार पोर्टल",
                schemeReq.summaryEn(),
                schemeReq.summaryHi(),
                schemeReq.benefitsEn(),
                schemeReq.benefitsHi(),
                schemeReq.eligibilityEn(),
                schemeReq.eligibilityHi(),
                schemeReq.applicationProcessEn(),
                schemeReq.applicationProcessHi(),
                schemeReq.requiredDocuments(),
                "Uttar Pradesh",
                "18+ Years",
                "All",
                "All",
                "https://sewayojan.up.nic.in/",
                schemeReq.sourceAuthority(),
                catId,
                true,
                true
        );
        mockMvc.perform(put("/api/v1/admin/schemes/" + createdSchemeId)
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updateReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nameEn", is("UP Sewayojan Employment Portal")));

        // Delete (deactivate) scheme
        mockMvc.perform(delete("/api/v1/admin/schemes/" + createdSchemeId)
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/v1/schemes/" + createdSchemeId))
                .andExpect(status().isNotFound());
    }
}
