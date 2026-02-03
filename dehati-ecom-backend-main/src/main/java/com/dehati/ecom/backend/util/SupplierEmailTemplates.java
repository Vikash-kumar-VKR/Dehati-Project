package com.dehati.ecom.backend.util;

import com.dehati.ecom.backend.dto.FranchiseEnquiryDto;

public class SupplierEmailTemplates {

    // एडमिन के लिए विस्तृत जानकारी वाला टेम्पलेट
    public static String buildAdminEmail(FranchiseEnquiryDto dto) {
        return "<html><body style='font-family: Arial, sans-serif; line-height: 1.6; color: #333;'>" +
                "<div style='max-width: 600px; margin: auto; border: 1px solid #ddd; border-radius: 10px; overflow: hidden;'>" +
                "<div style='background: #f99b07; color: white; padding: 20px; text-align: center;'>" +
                "<h2>New Supplier Enquiry</h2>" +
                "</div>" +
                "<div style='padding: 20px;'>" +
                "<h3 style='color: #f99b07; border-bottom: 2px solid #f99b07;'>1. Personal Details</h3>" +
                "<p><b>Name:</b> " + dto.getName() + "</p>" +
                "<p><b>Address:</b> " + dto.getAddress() + "</p>" +
                "<p><b>Contact:</b> " + dto.getContactNumber() + "</p>" +
                "<p><b>Email:</b> " + dto.getEmail() + "</p>" +

                "<h3 style='color: #f99b07; border-bottom: 2px solid #f99b07;'>2. Background Details</h3>" +
                "<p><b>Education:</b> " + dto.getEducation() + "</p>" +
                "<p><b>Skills:</b> " + dto.getSkills() + "</p>" +
                "<p><b>Profession:</b> " + dto.getCurrentProfession() + "</p>" +
                "<p><b>Hobbies:</b> " + dto.getHobbies() + "</p>" +

                "<h3 style='color: #f99b07; border-bottom: 2px solid #f99b07;'>3. Property Details</h3>" +
                "<p><b>Type:</b> " + dto.getPropertyType() + "</p>" +
                "<p><b>Size:</b> " + dto.getSize() + "</p>" +
                "<p><b>Location:</b> " + dto.getLocation() + "</p>" +
                "<p><b>Neighborhood Brands:</b> " + dto.getNeighborhoodBrands() + "</p>" +

                "<h3 style='color: #f99b07; border-bottom: 2px solid #f99b07;'>4. Other Details</h3>" +
                "<p><b>Helper:</b> " + dto.getHelperName() + "</p>" +
                "<p><b>Similar Business Exp:</b> " + dto.getPrevExpSimilar() + "</p>" +
                "<p><b>Franchising Exp:</b> " + dto.getPrevExpFranchising() + "</p>" +
                "<p><b>References:</b> " + dto.getReferences() + "</p>" +
                "</div>" +
                "<div style='background: #f6f6f6; padding: 10px; text-align: center; font-size: 12px;'>" +
                "Dehati App - System Generated Enquiry" +
                "</div>" +
                "</div>" +
                "</body></html>";
    }

    // यूजर के लिए पुष्टिकरण (Confirmation) टेम्पलेट
    public static String buildUserConfirmation(String name) {
        return "<html><body style='font-family: Arial, sans-serif; background: #f6f6f6; padding: 20px;'>" +
                "<table width='600' align='center' style='background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 10px rgba(0,0,0,0.1);'>" +
                "<tr><td style='height: 6px; background: #f99b07;'></td></tr>" +
                "<tr><td style='padding: 30px; text-align: center;'>" +
                "<h2 style='color: #2d2d2d;'>नमस्ते, " + name + "!</h2>" +
                "<p style='color: #4f4f4f;'><strong>देहाती (Dehati)</strong> सप्लायर पार्टनर आवेदन फॉर्म भरने के लिए धन्यवाद।</p>" +
                "<p style='color: #4f4f4f;'>हमने आपका आवेदन प्राप्त कर लिया है। हमारी टीम जल्द ही आपकी जानकारी की समीक्षा करेगी और आपसे संपर्क करेगी।</p>" +
                "<div style='margin-top: 25px; padding: 15px; background: #fffbeb; border: 1px solid #f99b07; border-radius: 8px;'>" +
                "<b>आगे क्या होगा?</b><br>हमारा प्रतिनिधि 48-72 घंटों के भीतर आपसे कॉल पर बात करेगा।" +
                "</div>" +
                "<p style='margin-top: 20px; font-size: 12px; color: #888;'>शुद्धता की पहचान - देहाती परिवार</p>" +
                "</td></tr>" +
                "</table>" +
                "</body></html>";
    }
}
