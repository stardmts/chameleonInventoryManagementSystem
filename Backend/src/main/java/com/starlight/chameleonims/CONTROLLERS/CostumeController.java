package com.starlight.chameleonims.CONTROLLERS;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.starlight.chameleonims.Costume;
import com.starlight.chameleonims.ENUMS.CostumeSize;
import com.starlight.chameleonims.Group;
import com.starlight.chameleonims.REPOSITORIES.CostumeRepository;
import com.starlight.chameleonims.REPOSITORIES.GroupRepository;
import com.starlight.chameleonims.SERVICES.TransactionService;

@RestController
@RequestMapping("/api/Costumes")
public class CostumeController {
    
    private final CostumeRepository costumeRepository;

    private final GroupRepository groupRepository;

    private final TransactionService transactionService;

    //private final ImageService imageService;

    public CostumeController(CostumeRepository costumeRepository, GroupRepository groupRepository, TransactionService transactionService) {
        this.costumeRepository = costumeRepository;
        this.groupRepository = groupRepository;
        this.transactionService = transactionService;
        //this.imageService = imageService;
    }

    @GetMapping
    public List<Costume> getAllCostumes() 
    {
        return costumeRepository.findAllByOrderByCostumeIdAsc();
    }

    @GetMapping("/Group/{groupId}")
    public List<Costume> getCostumesByGroup(@PathVariable String groupId) 
    {
        return costumeRepository.findByGroup(groupId);
    }

    @GetMapping("/{costumeId}")
    public Costume getCostumeById(@PathVariable String costumeId)
    {
        return costumeRepository.findById(costumeId).orElse(null);
    }
    
    @DeleteMapping("/Delete/{costumeId}")
    public ResponseEntity<?> deleteCostumeById(Authentication authentication, @PathVariable String costumeId) 
    {
        if (!costumeRepository.existsById(costumeId)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Costume doesnt exist");
        }

        transactionService.createTransaction(authentication, "Costume: " + costumeId + " has been deleted.");

        costumeRepository.deleteById(costumeId);

        return ResponseEntity.ok("Costume deleted");
    }

    @PostMapping("/AddCostume")
    public Costume createCostume(Authentication authentication, @RequestBody Costume costume) 
    {

        LocalDateTime date = LocalDateTime.now();

        transactionService.createTransaction(authentication, "Costume: " + costume.getCostumeId() + " has been created.");

        costume.setLastUpdated(date);

        String group_id = costume.getGroup();

        Group group = groupRepository.findById(group_id).orElse(null);

        if (group != null) {

            CostumeSize[] currentSizes = group.getGroupSizes();

            CostumeSize[] newSizes = Arrays.copyOf(currentSizes, currentSizes.length + 1);

            newSizes[newSizes.length - 1] = costume.getSize();

            group.setGroupSizes(newSizes);

            Integer newQuantity = (group.getGroupQuantity() + costume.getQuantity());

            group.setGroupQuantity(newQuantity);
        
        }

        return costumeRepository.save(costume);
    }

    @PatchMapping("/Update/{costumeId}")
    public ResponseEntity<?> updateCostumeById(Authentication authentication, @PathVariable String costumeId, @RequestBody Costume incomingUpdates)
    {
        Costume toUpdate = costumeRepository.findById(costumeId).orElseThrow(() -> new RuntimeException("Costume not found"));

        if (incomingUpdates.getName() != null) toUpdate.setName(incomingUpdates.getName());
        if (incomingUpdates.getGroup() != null) toUpdate.setGroup(incomingUpdates.getGroup());
        if (incomingUpdates.getCategory() != null) toUpdate.setCategory(incomingUpdates.getCategory());
        if (incomingUpdates.getColour() != null) toUpdate.setColour(incomingUpdates.getColour());
        if (incomingUpdates.getSize() != null) toUpdate.setSize(incomingUpdates.getSize());
        if (incomingUpdates.getQuantity() != null) toUpdate.setQuantity(incomingUpdates.getQuantity());
        if (incomingUpdates.getInStock() != null) toUpdate.setInStock(incomingUpdates.getInStock());
        if (incomingUpdates.getLocationCode() != null) toUpdate.setLocationCode(incomingUpdates.getLocationCode());
        if (incomingUpdates.getLastUpdated() != null) toUpdate.setLastUpdated(incomingUpdates.getLastUpdated());
        if (incomingUpdates.getCost() != null) toUpdate.setCost(incomingUpdates.getCost());
        if (incomingUpdates.getImageUrls() != null) toUpdate.setImageUrls(incomingUpdates.getImageUrls());

        costumeRepository.save(toUpdate);

        transactionService.createTransaction(authentication, "Costume: " + costumeId + " has been updated.");

        return ResponseEntity.ok("Costume updated successfully");
    }

    @GetMapping("/Search/{searchString}")
    public List<Costume> getCostumesBySearch(@PathVariable String searchString) 
    {
        return costumeRepository.findAll().stream().filter(costume -> ((costume.getCostumeId().contains(searchString)) || (costume.getName().contains(searchString)))).toList();
    }

    //@PostMapping("/ImageUpload")
    //public Map<String, Object> getUploadUrl() {
        
    //    return imageService.getUploadUrl();

    //}
    
}