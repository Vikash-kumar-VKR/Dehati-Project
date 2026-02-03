package com.dehati.ecom.backend.controller;


import com.dehati.ecom.backend.dto.FranchiseEnquiryDto;
import com.dehati.ecom.backend.dto.JobApplicationRequest;
import com.dehati.ecom.backend.service.ECommerceService;
import com.dehati.ecom.backend.util.EmailUtil;
import com.dehati.ecom.backend.util.MyResponseHandler;
import io.swagger.v3.oas.annotations.Operation;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/public/catalog")
public class PublicCatalogController {

    @Autowired
    private ECommerceService eCommerceService;

    @Autowired
    private EmailUtil emailUtil;


    // Get All Categories
    @Operation(summary = "Get All Categories", description = "Retrieves a list of all categories.")
    @GetMapping("/get-all-categories")
    public ResponseEntity<Object> getAllCategories() {
        return eCommerceService.getAllCategories();
    }

    // Get Products by Category
    @Operation(summary = "Get Products by Category", description = "Retrieves a list of products associated with a specific category.")
    @GetMapping("/categories/{categoryId}/products")
    public ResponseEntity<Object> getProductsByCategory(@PathVariable Long categoryId, @RequestParam(defaultValue = "0") int page, @RequestParam(defaultValue = "10") int size, @RequestParam(defaultValue = "productId") String sortBy, @RequestParam(defaultValue = "asc") String sortDir) {
        return eCommerceService.getProductsByCategory(categoryId, page, size, sortBy, sortDir);
    }

    // Get Product details
    @Operation(summary = "Get Product Details", description = "Retrieves details of a specific product.")
    @GetMapping("/products/{productId}")
    public ResponseEntity<Object> getProductDetails(@PathVariable Long productId) {
        return eCommerceService.getProductDetails(productId);
    }

    // Send Email for the Franchise Enquiry
    @Operation(summary = "Submit Franchise Enquiry", description = "Submits a franchise enquiry and sends a confirmation email.")
    @PostMapping("/submit-franchise-enquiry")
    public ResponseEntity<Object> submitFranchiseEnquiry(@RequestBody FranchiseEnquiryDto request) {
        try {
            // नाम न होने पर "देहाती परिवार" सेट करें
            if (request.getName() == null || request.getName().isEmpty()) {
                request.setName("देहाती परिवार");
            }
            emailUtil.sendFranchiseEnquiryEmails(request);

            return MyResponseHandler.generateResponse(HttpStatus.OK, false, "Enquiry submitted successfully. Confirmation email sent.", null);

        } catch (Exception e) {
            return MyResponseHandler.generateResponse(HttpStatus.INTERNAL_SERVER_ERROR, true, "Failed to send enquiry. Please try again later.", null);
        }
    }

    // Send Email for the Stockist Enquiry
    @Operation(summary = "Submit Stockist Enquiry", description = "Submits a stockist enquiry and sends a confirmation email.")
    @PostMapping("/submit-stockist-enquiry")
    public ResponseEntity<Object> submitStockistEnquiry(@RequestBody FranchiseEnquiryDto request) {
        try {
            // नाम न होने पर "देहाती परिवार" सेट करें
            if (request.getName() == null || request.getName().isEmpty()) {
                request.setName("देहाती परिवार");
            }
            emailUtil.sendStockistEnquiryEmails(request);

            return MyResponseHandler.generateResponse(HttpStatus.OK, false, "Enquiry submitted successfully. Confirmation email sent.", null);

        } catch (Exception e) {
            return MyResponseHandler.generateResponse(HttpStatus.INTERNAL_SERVER_ERROR, true, "Failed to send enquiry. Please try again later.", null);
        }


    }

    // Send Email for the PUC Application
    @Operation(summary = "Submit PUC Application", description = "Submits a PUC application and sends a confirmation email.")
    @PostMapping("/submit-puc-application")
    public ResponseEntity<Object> submitPucEnquiry(@RequestBody FranchiseEnquiryDto request) {
        try {
            // नाम न होने पर "देहाती परिवार" सेट करें
            if (request.getName() == null || request.getName().isEmpty()) {
                request.setName("देहाती परिवार");
            }

            emailUtil.sendPucEnquiryEmails(request);

            return MyResponseHandler.generateResponse(HttpStatus.OK, false, "Enquiry submitted successfully. Confirmation email sent.", null);

        } catch (Exception e) {
            return MyResponseHandler.generateResponse(HttpStatus.INTERNAL_SERVER_ERROR, true, "Failed to send enquiry. Please try again later.", null);
        }
    }

    // Send Email for the Supplier Application Form
    @Operation(summary = "Submit Supplier Application Form", description = "Submits a supplier application form and sends a confirmation email.")
    @PostMapping("/submit-supplier-application")
    public ResponseEntity<Object> submitSupplierEnquiry(@RequestBody FranchiseEnquiryDto request) {
        try {
            // नाम न होने पर "देहाती परिवार" सेट करें
            if (request.getName() == null || request.getName().isEmpty()) {
                request.setName("देहाती परिवार");
            }

            emailUtil.sendSupplierEnquiryEmails(request);

            return MyResponseHandler.generateResponse(HttpStatus.OK, false, "Enquiry submitted successfully. Confirmation email sent.", null);

        } catch (Exception e) {
            return MyResponseHandler.generateResponse(HttpStatus.INTERNAL_SERVER_ERROR, true, "Failed to send enquiry. Please try again later.", null);
        }


    }

    // Send Email for the Career Application Form
    @Operation(summary = "Submit Career Application Form", description = "Submits a career application form and sends a confirmation email.")
    @PostMapping(value = "/submit-career-application", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Object> submitCareerEnquiry(@ModelAttribute JobApplicationRequest request) {
        try {
            // बेसिक वैलिडेशन
            if (request.getEmail() == null || request.getResume() == null) {
                return MyResponseHandler.generateResponse(HttpStatus.BAD_REQUEST, true, "Email and Resume are required.", null);
            }

            // convert file before async
            request.setResumeBytes(request.getResume().getBytes());
            request.setResumeFileName(request.getResume().getOriginalFilename());


            emailUtil.processApplication(request);

            return MyResponseHandler.generateResponse(HttpStatus.OK, false, "आपका आवेदन सफलतापूर्वक भेज दिया गया है।", null);


        } catch (Exception e) {
            return MyResponseHandler.generateResponse(HttpStatus.INTERNAL_SERVER_ERROR, true, "सर्वर में समस्या आई। फिर से प्रयास करें।", null);

        }

    }

    // Get All Products (Storefront / Shop Page)
    @Operation(summary = "Get All Products", description = "Retrieves a list of all products.")
    @GetMapping("/get-all-products")
    public ResponseEntity<Object> getAllProducts(@RequestParam(defaultValue = "0") int page, @RequestParam(defaultValue = "12") int size, @RequestParam(defaultValue = "createTime") String sortBy, @RequestParam(defaultValue = "desc") String sortDir) {
        return eCommerceService.getAllProductsPaginated(page, size, sortBy, sortDir);
    }

    // Search Products (e.g., search?keyword=rice)
    @Operation(summary = "Search Products", description = "Searches for products based on a keyword.")
    @GetMapping("/search")
    public ResponseEntity<Object> searchProducts(@RequestParam String keyword, @RequestParam(defaultValue = "0") int page, @RequestParam(defaultValue = "10") int size, @RequestParam(defaultValue = "sellingPrice") String sortBy, @RequestParam(defaultValue = "asc") String sortDir) {
        return eCommerceService.searchProducts(keyword, page, size, sortBy, sortDir);

    }


}
