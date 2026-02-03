package com.dehati.ecom.backend.serviceImpl;

import com.dehati.ecom.backend.entity.Cart;
import com.dehati.ecom.backend.entity.CartItem;
import com.dehati.ecom.backend.entity.ProductVariant;
import com.dehati.ecom.backend.entity.User;
import com.dehati.ecom.backend.repository.CartItemRepository;
import com.dehati.ecom.backend.repository.CartRepository;
import com.dehati.ecom.backend.repository.ProductVariantRepository;
import com.dehati.ecom.backend.repository.UserRepository;
import com.dehati.ecom.backend.service.CartService;
import com.dehati.ecom.backend.util.MyResponseHandler;
import jakarta.transaction.Transactional;
import lombok.extern.log4j.Log4j2;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@Log4j2
public class CartServiceImpl implements CartService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private ProductVariantRepository variantRepository;

    @Autowired
    private UserRepository userRepository;



    @Override
    @Transactional
    public ResponseEntity<Object> add(String userEmail, Long variantId, int qty) {
        log.info("Add to cart called");
        try {
            ProductVariant variant = variantRepository.findById(variantId).orElseThrow(() -> new RuntimeException("Product variant not found"));
            if(variant.getQuantityInStock() < qty || variant.getQuantityInStock() ==0){

                return MyResponseHandler.generateResponse(HttpStatus.BAD_REQUEST, true, "Insufficient stock", null);
            }


            Cart cart = getOrCreateCart(userEmail);
            Optional<CartItem> existingItem = cartItemRepository.findByCartAndVariant(cart, variant);


            if(existingItem.isPresent()){
                CartItem item = existingItem.get();
                item.setQuantity(item.getQuantity() + qty);
                cartItemRepository.save(item);
            } else {
                CartItem newItem = new CartItem();
                newItem.setVariant(variant);
                newItem.setQuantity(qty);
               // newItem.setCart
            }



return  null;


        } catch (Exception e ){
            log.info("Failed to add to cart: {}"+e.getMessage());
            return MyResponseHandler.generateResponse(HttpStatus.BAD_GATEWAY, true, "Unable to add to cart",null);
        }
    }


   private Cart getOrCreateCart(String email){
       User user = userRepository.findByEmail(email).orElseThrow();

       return cartRepository.findByUser_Email(user).orElseGet(()-> {
           Cart newCart = new Cart();
           newCart.setUser(user);
           return cartRepository.save(newCart);
       });

   }

    @Override
    public ResponseEntity<Object> getMyCart(String username) {
        return null;
    }

    @Override
    public ResponseEntity<Object> updateCartQuantity(Long itemId, int qty) {
        return null;
    }

    @Override
    public ResponseEntity<Object> removeFromCart(Long itemId) {
        return null;
    }
}
