package com.dehati.ecom.backend.util;


import com.dehati.ecom.backend.dto.FranchiseEnquiryDto;
import com.dehati.ecom.backend.dto.JobApplicationRequest;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.extern.log4j.Log4j2;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.ClassPathResource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;
import org.springframework.util.FileCopyUtils;

import java.io.IOException;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;


@Component
@Log4j2
public class EmailUtil {

    public static final String SEND_FROM = "sendFrom";
    public static final String DESC = "desc";
    public static final String SEND_TO = "emailTo";
    public static final String EMAIL_SUBJECT = "subjectOf";
    public static final String OTP = "otp";
    public static final String USERNAME = "userName";
    private static final String VERIFY_FORGOT_PASSWORD_TEMPLATE = "templates/verify-forgot-password.html";
    private static final String EMAIL_VERIFICATION_TEMPLATE = "templates/email-verification.html";
    private static final String OTP_PLACEHOLDER = "{otp}";
    private static final String REGISTRATION_SUCCESS_TEMPLATE = "templates/registration-success.html";
    private static final String NAME_PLACEHOLDER = "{name}";
    private static final String FORGOT_PASSWORD_TEMPLATE = "templates/forgot-password.html";
    private static final String PASSWORD_PLACEHOLDER = "{password}";
    private static final String USERNAME_PLACEHOLDER = "{username}";
    // Email configuration constants
    private static final String TEXTHTML = "text/html";
    private static final String MAILSEND = "mail/send";
     private final String ADMIN_EMAIL = "pinglalbart@gmail.com";
  //  private final String ADMIN_EMAIL = "bihardehati@gmail.com";
    @Autowired
    public JavaMailSender mailSender;
    @Value("${spring.mail.host}")
    private String smtpServerHost;

    @Value("${spring.mail.username}")
    private String smtpUserName;

    @Value("${spring.mail.password}")
    private String smtpUserPassword;

    @Value("${spring.mail.port}")
    private int smtpPort;


    @Async
    public void processApplication(JobApplicationRequest request) {
        try {

            // 1. Send detailed email with Resume to ADMIN
            log.info("Sending Detailed Email to Admin For Career Application");
            sendEmailtoAdminWithAttachement(ADMIN_EMAIL, "New Job Application: " + request.getApplyForPost() + " - " + request.getName(), JobEmailTemplates.buildAdminJobEmail(request.getName(), request.getMobile(), request.getEmail(), request.getQualifications(), request.getApplyForPost(), request.getExperience()), request);
            // 2. send confirmation to APPLICANT
            sendHtmlEmail(request.getEmail(), "Application Received - Dehati Team - " + request.getName(), JobEmailTemplates.buildApplicantConfirmation(request.getName()));


        } catch (Exception e) {
            log.error("Error processing application: " + e.getMessage());
        }


    }

    private void sendEmailtoAdminWithAttachement(String adminEmail, String subject, String htmlBody, JobApplicationRequest request) throws MessagingException {
        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

        helper.setFrom(smtpUserName);
        helper.setTo(adminEmail);
        helper.setSubject(subject);
        helper.setText(htmlBody, true);

        // Resume Attachment logic
        if (request.getResumeBytes() != null) {
            helper.addAttachment(request.getResumeFileName(), new ByteArrayResource(request.getResumeBytes()));
        }
        mailSender.send(message);


    }

    @Async
    public void sendSupplierEnquiryEmails(FranchiseEnquiryDto request) {
        try {
            // 1. Send Detailed Email to Admin
            log.info("Sending Detailed Email to Admin");

            sendHtmlEmail(ADMIN_EMAIL, "नई देहाती सप्लायर आवेदन प्राप्त हुआ – " + request.getName(), SupplierEmailTemplates.buildAdminEmail(request));

            // 2. Send Confirmation Email to User
            log.info("Sending Confirmation Email to User");
            sendHtmlEmail(request.getEmail(), "आपका देहाती सप्लायर आवेदन सफलतापूर्वक प्राप्त हुआ", SupplierEmailTemplates.buildUserConfirmation(request.getName()));

        } catch (Exception e) {
            log.error("Error sending supplier enquiry emails: " + e.getMessage());
        }
    }

    @Async
    public void sendPucEnquiryEmails(FranchiseEnquiryDto request) {
        try {
            // 1. Send Detailed Email to Admin
            log.info("Sending Detailed Email to Admin for PUC Enquiry");
            sendHtmlEmail(ADMIN_EMAIL, "नई देहाती पीयूसी (PUC) आवेदन प्राप्त हुआ – " + request.getName(), PucEmailTemplates.buildAdminEmail(request));
            // 2. Send Confirmation Email to User
            log.info("Sending Confirmation Email to User for PUC Enquiry");
            sendHtmlEmail(request.getEmail(), "आपका देहाती पीयूसी (PUC) आवेदन सफलतापूर्वक प्राप्त हुआ", PucEmailTemplates.buildUserConfirmation(request.getName()));

        } catch (Exception e) {
            log.error("Error sending PUC enquiry emails:");
        }
    }


    @Async
    public void sendStockistEnquiryEmails(FranchiseEnquiryDto request) {

        try {
            // 1. Send Detailed Email to Admin
            log.info("Sending Detailed Email to Admin for Stockist Enquiry");
            sendHtmlEmail(ADMIN_EMAIL, "नई देहाती स्टॉकिस्ट आवेदन प्राप्त हुआ - " + request.getName(), StockistEmailTemplates.buildAdminEmail(request));
            // 2. Send Confirmation Email to User
            log.info("Sending Confirmation Email to User for Stockist Enquiry");
            sendHtmlEmail(request.getEmail(), "आपका देहाती स्टॉकिस्ट आवेदन सफलतापूर्वक प्राप्त हुआ", StockistEmailTemplates.buildUserConfirmation(request.getName()));

        } catch (Exception e) {
            log.info("Error sending Stockist enquiry emails:");

        }
    }


    @Async
    public void sendFranchiseEnquiryEmails(FranchiseEnquiryDto dto) {
        try {

            // 1. Send Detailed Email to Admin
            log.info("Sending Detailed Email to Admin for Franchise Enquiry");
            sendHtmlEmail(ADMIN_EMAIL, "नई देहाती फ्रैंचाइज़ी आवेदन प्राप्त हुआ - " + dto.getName(), FranchiseEmailTemplates.buildAdminEmail(dto));

            // 2. Send Confirmation Email to User
            log.info("Sending Confirmation Email to User for Franchise Enquiry");
            sendHtmlEmail(dto.getEmail(), "देहाती फ्रैंचाइज़ी: आवेदन प्राप्त हुआ | धन्यवाद", FranchiseEmailTemplates.buildUserConfirmation(dto.getName()));


        } catch (Exception e) {
            log.error("Error sending franchise enquiry emails:");
        }

    }

    private void sendHtmlEmail(String to, String subject, String htmlBody) throws MessagingException {

        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
        helper.setFrom(smtpUserName);
        helper.setTo(to);
        helper.setSubject(subject);

        helper.setText(htmlBody, true);
        mailSender.send(message);


    }


    public boolean verifyEmailForForgotPassword(String email, String otp, String name) {
        // Input Validation
        if (!isValidInput(email, otp)) {
            return false;
        }


        MimeMessage mimeMessage = null;

        MimeMessageHelper mimeMessageHelper = null;
        try {
            log.info("Attempting to send OTP verification email to For Forgot Password: " + email);
            mimeMessage = mailSender.createMimeMessage();
            mimeMessageHelper = new MimeMessageHelper(mimeMessage, true, "UTF-8");


            mimeMessageHelper.setTo(email.trim());
            mimeMessageHelper.setSubject("Dehati: पासवर्ड रिसेट के लिए आपका OTP");
            mimeMessageHelper.setFrom(smtpUserName);


            // Load and procedss HTML template
            String htmlContent = loadVerifyForgotPasswordTemplate(otp, name);
            mimeMessageHelper.setText(htmlContent, true);

            mailSender.send(mimeMessage);

            log.info("OTP verification email sent successfully to For Forgot Password");
            return true;


        } catch (MessagingException e) {
            log.error("MessagingException occurred while sending verification email to For Forgot Password");
            return false;
        } catch (Exception e) {
            log.error("Unexpected error occurred while sending verification email to For Forgot Password");
            return false;
        } finally {
            mimeMessageHelper = null;
            mimeMessage = null;
        }
    }

    private String loadVerifyForgotPasswordTemplate(String otp, String name) {

        try {
            ClassPathResource resource = new ClassPathResource(VERIFY_FORGOT_PASSWORD_TEMPLATE);
            String template = FileCopyUtils.copyToString(new InputStreamReader(resource.getInputStream(), StandardCharsets.UTF_8));

            // Replace Otp Placeholder and Name Placeholder with actual OTP and Name
            String processedTemplate = template.replace(OTP_PLACEHOLDER, otp);
            processedTemplate = processedTemplate.replace(NAME_PLACEHOLDER, (name != null) ? name : "देहाती परिवार");
            return processedTemplate;

        } catch (IOException e) {
            log.error("IOException while loading verify forgot password email template: " + e.getMessage());
            throw new RuntimeException(e);
        }
    }


    public boolean verifyEmailForOtpVerification(String email, String otp) {
        // Input Validation
        if (!isValidInput(email, otp)) {
            return false;
        }

        MimeMessage mimeMessage = null;

        MimeMessageHelper mimeMessagehelper = null;

        try {
            log.info("Attempting to send OTP verification email to: " + email);


            mimeMessage = mailSender.createMimeMessage();
            mimeMessagehelper = new MimeMessageHelper(mimeMessage, true, "UTF-8");


            mimeMessagehelper.setTo(email.trim());
            mimeMessagehelper.setSubject("देहाती_खाया_100_साल_पाया - Email Verification Required");
            mimeMessagehelper.setFrom(smtpUserName);

            // Load and process HTML template
            String htmlContent = loadEmailTemplateForOtpVerification(otp);
            mimeMessagehelper.setText(htmlContent, true);


            mailSender.send(mimeMessage);


            log.info("OTP verification email sent successfully to: " + email);
            return true;

        } catch (MessagingException e) {
            log.error("MessagingException occurred while sending verification email to " + email + ": " + e.getMessage());
            log.error("Exception details: " + e.getClass().getSimpleName() + " - " + e.getCause());
            return false;
        } catch (Exception e) {
            log.error("Unexpected error occurred while sending verification email to " + email + ": " + e.getMessage());
            log.error("Exception details: " + e.getClass().getSimpleName() + " - " + e.getCause());
            return false;
        } finally {
            // Clean up resources
            mimeMessagehelper = null;
            mimeMessage = null;

        }

    }

    private boolean isValidInput(String email, String otp) {
        if (email == null || email.trim().isEmpty()) {
            log.error("Email is null or empty");
            return false;
        }

        if (otp == null || otp.trim().isEmpty()) {
            log.error("OTP is null or empty");
            return false;
        }

        if (!isValidEmailFormat(email)) {
            log.error("Email format is invalid: " + email);
            return false;
        }

        return true;
    }

    private boolean isValidEmailFormat(String email) {
        if (email == null || email.trim().isEmpty()) {
            return false;
        }

        String emailRegex = "^[a-zA-Z0-9_+&*-]+(?:\\.[a-zA-Z0-9_+&*-]+)*@(?:[a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,}$";

        return email.matches(emailRegex);
    }

    private String loadEmailTemplateForOtpVerification(String otp) throws IOException {
        try {
            ClassPathResource resource = new ClassPathResource(EMAIL_VERIFICATION_TEMPLATE);
            String template = FileCopyUtils.copyToString(new InputStreamReader(resource.getInputStream(), StandardCharsets.UTF_8));

            // Repalce OTP placeholder with actual OTP
            return template.replace(OTP_PLACEHOLDER, otp);

        } catch (IOException e) {
            log.error("IOException while loading email template: " + e.getMessage());
            throw e;
        }
    }

    public boolean sendRegistrationSuccess(String email, String name) {
        if (!isValidInput(email, "123456")) {
            return false;
        }

        MimeMessage mimeMessage = null;
        MimeMessageHelper mimeMessageHelper = null;

        try {
            log.info("Attempting to send registration success email to: " + email);

            mimeMessage = mailSender.createMimeMessage();
            mimeMessageHelper = new MimeMessageHelper(mimeMessage, true, "UTF-8");

            mimeMessageHelper.setTo(email.trim());
            mimeMessageHelper.setSubject("देहाती शॉप में आपका स्वागत – 100% नैचुरल, हेल्दी और स्वादिष्ट उत्पाद आपका इंतजार कर रहे हैं");
            mimeMessageHelper.setFrom(smtpUserName);


            String html = loadRegistrationtemplate(name);
            mimeMessageHelper.setText(html, true);

            mailSender.send(mimeMessage);
            log.info("Registration success email sent successfully to: " + email);
            return true;

        } catch (MessagingException e) {
            log.error("MessagingException occurred while sending registration success email to " + email + ": " + e.getMessage());
            return false;
        } catch (Exception e) {
            log.error("Unexpected error occurred while sending registration success email to " + email + ": " + e.getMessage());
            return false;
        } finally {
            mimeMessageHelper = null;
            mimeMessage = null;
        }
    }

    private String loadRegistrationtemplate(String name) throws IOException {
        try {
            ClassPathResource resource = new ClassPathResource(REGISTRATION_SUCCESS_TEMPLATE);
            String template = FileCopyUtils.copyToString(new InputStreamReader(resource.getInputStream(), StandardCharsets.UTF_8));
            return template.replace(NAME_PLACEHOLDER, name == null ? "Customer" : name);

        } catch (IOException e) {
            log.error("IOException while loading registration email template: " + e.getMessage());
            throw e;
        }
    }

    public boolean sendForgotPassword(String email, String tempPassword, String name) {
        // Input validation
        if (!isValidInput(email, tempPassword)) {
            return false;
        }

        MimeMessage mimemessage = null;
        MimeMessageHelper mimeMessageHelper = null;

        try {
            log.info("Attempting to send forgot password email to: " + email);

            mimemessage = mailSender.createMimeMessage();
            mimeMessageHelper = new MimeMessageHelper(mimemessage, true, "UTF-8");

            // Set email properties
            mimeMessageHelper.setTo(email.trim());
            mimeMessageHelper.setSubject("देहाती शॉप – अपना पासवर्ड रीसेट करने के लिए नीचे दिए निर्देशों का पालन करें");
            mimeMessageHelper.setFrom(smtpUserName);

            // Load and process HTML template
            String htmlContent = loadForgotPasswordTemplate(tempPassword, name);
            mimeMessageHelper.setText(htmlContent, true);


            mailSender.send(mimemessage);

            log.info("Forgot password email successfully sent to: " + email);
            return true;

        } catch (MessagingException e) {
            log.error("MessagingException occurred while sending forgot password email to " + email + ": " + e.getMessage());
            return false;
        } catch (Exception e) {
            log.error("Unexpected error occurred while sending forgot password email to " + email + ": " + e.getMessage());
            return false;
        } finally {
            mimeMessageHelper = null;
            mimemessage = null;
        }

    }

    private String loadForgotPasswordTemplate(String temporaryPassword, String userName) throws IOException {
        try {
            ClassPathResource resource = new ClassPathResource(FORGOT_PASSWORD_TEMPLATE);
            String template = FileCopyUtils.copyToString(new InputStreamReader(resource.getInputStream(), StandardCharsets.UTF_8));


            // Repalace placeholders with actual values
            String processedTemplate = template.replace(PASSWORD_PLACEHOLDER, temporaryPassword);
            processedTemplate = processedTemplate.replace(USERNAME_PLACEHOLDER, userName != null ? userName : "Customer");
            return processedTemplate;

        } catch (IOException e) {
            log.error("IOException while loading forgot password email template: " + e.getMessage());
            throw e;
        }

    }


}
