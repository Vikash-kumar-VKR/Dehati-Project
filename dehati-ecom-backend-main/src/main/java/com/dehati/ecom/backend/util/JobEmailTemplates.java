package com.dehati.ecom.backend.util;

public class JobEmailTemplates {

    // 1. एडमिन के लिए ईमेल टेम्पलेट (Admin Template)
    public static String buildAdminJobEmail(String name, String mobile, String email, String qualifications, String post, String exp) {
        return "<html><body style='font-family: Arial, sans-serif; color: #333;'>" +
                "<div style='max-width: 600px; margin: auto; border: 1px solid #eee; border-radius: 8px; overflow: hidden;'>" +
                "<div style='background: #f99b07; color: white; padding: 20px; text-align: center;'><h2>New Job Application Received</h2></div>" +
                "<div style='padding: 20px;'>" +
                "<table width='100%' cellpadding='8' style='border-collapse: collapse;'>" +
                "<tr><td style='border-bottom: 1px solid #eee;'><b>Name:</b></td><td>" + name + "</td></tr>" +
                "<tr><td style='border-bottom: 1px solid #eee;'><b>Mobile:</b></td><td>" + mobile + "</td></tr>" +
                "<tr><td style='border-bottom: 1px solid #eee;'><b>Email:</b></td><td>" + email + "</td></tr>" +
                "<tr><td style='border-bottom: 1px solid #eee;'><b>Post Applied:</b></td><td><span style='color:#d35400; font-weight:bold;'>" + post + "</span></td></tr>" +
                "<tr><td style='border-bottom: 1px solid #eee;'><b>Qualifications:</b></td><td>" + qualifications + "</td></tr>" +
                "<tr><td style='border-bottom: 1px solid #eee;'><b>Experience:</b></td><td>" + exp + "</td></tr>" +
                "</table>" +
                "<p style='margin-top:20px; font-size: 13px; color: #666;'>Note: The resume is attached to this email.</p>" +
                "</div></div></body></html>";
    }

    // 2. आवेदक के लिए कन्फर्मेशन टेम्पलेट (Applicant Template)
    public static String buildApplicantConfirmation(String name) {
        String displayName = (name != null && !name.isEmpty()) ? name : "देहाती परिवार के सदस्य";
        return "<html><body style='margin:0; padding:0; background-color: #f6f6f6;'>" +
                "<table width='100%' bgcolor='#f6f6f6' cellpadding='0' cellspacing='0'><tr><td align='center' style='padding: 40px 0;'>" +
                "<table width='600' bgcolor='#ffffff' style='border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);'>" +
                "<tr><td height='6' bgcolor='#f99b07'></td></tr>" +
                "<tr><td style='padding: 30px; text-align: center;'>" +
                "<h1 style='color: #2d2d2d; font-size: 24px;'>नमस्ते " + displayName + "!</h1>" +
                "<p style='color: #4f4f4f; font-size: 16px; line-height: 1.6;'>आपका आवेदन सफलतापूर्वक प्राप्त हो गया है।</p>" +
                "<div style='background: #fffbeb; border: 1px solid #f99b07; border-radius: 8px; padding: 20px; margin: 20px 0; text-align: left;'>" +
                "<p style='margin: 0; color: #2d2d2d;'><b>देहाती (Dehati)</b> के साथ जुड़ने में रुचि दिखाने के लिए धन्यवाद। हमारी HR टीम आपके रिज्यूमे की समीक्षा करेगी और उपयुक्त पाए जाने पर आपसे संपर्क करेगी।</p>" +
                "</div>" +
                "<p style='color: #888; font-size: 13px;'>सादर,<br>HR टीम, देहाती</p>" +
                "</td></tr>" +
                "<tr><td bgcolor='#2d2d2d' style='padding: 15px; text-align: center; color: #f99b07; font-size: 12px;'>देहाती खाया, 100 साल पाया</td></tr>" +
                "</table></td></tr></table></body></html>";
    }
}
