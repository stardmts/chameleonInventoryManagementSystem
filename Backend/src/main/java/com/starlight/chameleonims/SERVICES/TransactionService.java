package com.starlight.chameleonims.SERVICES;

import java.time.LocalDateTime;
import java.util.Random;

import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import com.starlight.chameleonims.REPOSITORIES.TransactionRepository;
import com.starlight.chameleonims.REPOSITORIES.UserRepository;
import com.starlight.chameleonims.Transaction;
import com.starlight.chameleonims.User;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;

    private final UserRepository userRepository;

    public TransactionService(TransactionRepository transactionRepository, UserRepository userRepository) {
        this.transactionRepository = transactionRepository;
        this.userRepository = userRepository;
    }

    public void createTransaction(Authentication authentication, String body) {

        User user = userRepository.findByUserEmail(authentication.getName()).orElse(null);

        String CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

        Random random = new Random();
        StringBuilder sb = new StringBuilder(6);
            
        for (int i = 0; i < 6; i++) {
            int index = random.nextInt(CHARACTERS.length());
            sb.append(CHARACTERS.charAt(index));
        }

        String result = sb.toString();

        LocalDateTime date = LocalDateTime.now();

        Transaction transaction = new Transaction();
        
        transaction.setTransactionId(result);
        transaction.setTransactionBody(body + " | by: " + (user.getFirstName()) + " " + (user.getSecondName()));
        transaction.setTransactionDate(date);
        
        transactionRepository.save(transaction);
    
    }

}
