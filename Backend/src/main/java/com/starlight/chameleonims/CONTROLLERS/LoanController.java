package com.starlight.chameleonims.CONTROLLERS;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.starlight.chameleonims.Costume;
import com.starlight.chameleonims.ENUMS.LoanStatus;
import com.starlight.chameleonims.ENUMS.OrderStatus;
import com.starlight.chameleonims.Loan;
import com.starlight.chameleonims.Order;
import com.starlight.chameleonims.REPOSITORIES.CostumeRepository;
import com.starlight.chameleonims.REPOSITORIES.LoanRepository;
import com.starlight.chameleonims.REPOSITORIES.OrderRepository;

@RestController
@RequestMapping("/api/Loans")
public class LoanController {

    private final OrderRepository orderRepository;

    private final LoanRepository loanRepository;

    private final CostumeRepository costumeRepository;

    public LoanController(LoanRepository loanRepository, OrderRepository orderRepository, CostumeRepository costumeRepository) {
        this.loanRepository = loanRepository;
        this.orderRepository = orderRepository;
        this.costumeRepository = costumeRepository;
    }

    @GetMapping
    public List<Loan> getAllLoans() 
    {
        return loanRepository.findAllByOrderByLoanIdAsc();
    }

    @GetMapping("/Costume/{costumeId}")
    public List<Loan> getAllLoansByCostumeId(@PathVariable String costumeId) 
    {
        return loanRepository.findAllByCostumeId(costumeId);
    }

    @GetMapping("/{loanId}")
    public Loan getAllLoans(@PathVariable String loanId) 
    {
        return loanRepository.findById(loanId).orElse(null);
    }

    @GetMapping("Order/{orderId}")
    public List<Loan> getAllLoansByOrder(@PathVariable String orderId) 
    {
        return loanRepository.findByOrderId(orderId);
    }
    
    @DeleteMapping("/Delete/{loanId}")
    public ResponseEntity<?> deleteLoanById(@PathVariable String loanId)
    {
        if (!loanRepository.existsById(loanId)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Loan not found");
        }

        Loan loan = loanRepository.findById(loanId).orElse(null);

        Costume costume = costumeRepository.findById(loan.getCostumeId()).orElse(null);

        if (costume == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Loan not found");
        }

        Integer updatedStockCount = (costume.getInStock()) + (loan.getQuantity());

        costume.setInStock(updatedStockCount);

        costumeRepository.save(costume);

        loanRepository.deleteById(loanId);

        return ResponseEntity.ok("Loan succesfully deleted");
    }

    @PostMapping("/AddLoan")
    public Loan createLoan(@RequestBody Loan loan)
    {
        if (loan.getStatus().equals(LoanStatus.PICKED)) {
            Costume costume = costumeRepository.findById(loan.getCostumeId()).orElse(null);
            costume.setInStock((costume.getInStock()) - (loan.getQuantity()));
            costumeRepository.save(costume);
        }

        Order order = orderRepository.findById(loan.getOrderId()).orElse(null);

        if (order != null) {
            if (loan.getStatus().equals(LoanStatus.TO_BE_PICKED) || loan.getStatus().equals(LoanStatus.NOT_STARTED)) {
                order.setStatus(OrderStatus.PICKING_IN_PROGRESS);
            }
        }

        return loanRepository.save(loan);
    }

    @PatchMapping("/Update/{loanId}")
    public ResponseEntity<?> updateLoanById(@PathVariable String loanId, @RequestBody Loan incomingUpdates)
    {
        Loan toUpdate = loanRepository.findById(loanId).orElseThrow(() -> new RuntimeException("Loan not found"));

        Integer quantity = toUpdate.getQuantity();
        LoanStatus status = toUpdate.getStatus();
        String costumeId = toUpdate.getCostumeId();

        if (incomingUpdates.getLoanId() != null) toUpdate.setLoanId(incomingUpdates.getLoanId());
        if (incomingUpdates.getOrderId() != null) toUpdate.setOrderId(incomingUpdates.getOrderId());
        if (incomingUpdates.getStartDate() != null) toUpdate.setStartDate(incomingUpdates.getStartDate());
        if (incomingUpdates.getEndDate() != null) toUpdate.setEndDate(incomingUpdates.getEndDate());
        if (incomingUpdates.getCostumeId() != null) toUpdate.setCostumeId(incomingUpdates.getCostumeId());
        if (incomingUpdates.getQuantity() != null) toUpdate.setQuantity(incomingUpdates.getQuantity());
        if (incomingUpdates.getStatus() != null) toUpdate.setStatus(incomingUpdates.getStatus());

        Costume costume = costumeRepository.findById(costumeId).orElse(null);

        List<Loan> loans = loanRepository.findByOrderId(toUpdate.getOrderId());

        if (loans.isEmpty()) {
            orderRepository.deleteById(toUpdate.getOrderId());
        }

        Long pickedCount = loans.stream().filter(loan -> loan.getStatus() == LoanStatus.PICKED).count();

        Long returnedCount = loans.stream().filter(loan -> loan.getStatus() == LoanStatus.RETURNED).count();

        Order order = orderRepository.findById(toUpdate.getOrderId()).orElse(null);

        if (costume != null) {

            if (toUpdate.getQuantity() == 0) {

                costume.setInStock((costume.getInStock()) + (quantity));
                costumeRepository.save(costume);

                loanRepository.deleteById(toUpdate.getLoanId());

                if (returnedCount == loans.size()) {
                    loanRepository.deleteAllInBatch(loans);
                    orderRepository.delete(order);
                }

                return ResponseEntity.ok("Loan updated successfully");

            }

            if (status != LoanStatus.PICKED && toUpdate.getStatus() == LoanStatus.PICKED) {

                costume.setInStock(costume.getInStock() - toUpdate.getQuantity());
                costumeRepository.save(costume);

            }

            else if (status != LoanStatus.READY_TO_RETURN && toUpdate.getStatus() == LoanStatus.RETURNED) {

                costume.setInStock(costume.getInStock() + quantity);
                costumeRepository.save(costume);
                toUpdate.setStatus(LoanStatus.READY_TO_RETURN);

            }

        }

        loanRepository.save(toUpdate);

        if (order != null ) {
            if (pickedCount == loans.size()) {
                order.setStatus(OrderStatus.READY_FOR_HIRE);
                orderRepository.save(order);
            }
            else if (pickedCount > 0) {
                order.setStatus(OrderStatus.PICKING_IN_PROGRESS);
                orderRepository.save(order);
            }
            else if (pickedCount == 0) {
                order.setStatus(OrderStatus.TO_BE_PICKED);
            }

            if (returnedCount == loans.size()) {
                loanRepository.deleteAllInBatch(loans);
                orderRepository.delete(order);
            }
        }

        return ResponseEntity.ok("Loan updated successfully");
    }
    
}