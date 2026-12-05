package com.example.demo.Controller;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Model.WaterEntity;
import com.example.demo.Service.WaterService;
import org.springframework.web.bind.annotation.CrossOrigin;
import java.util.List;

@CrossOrigin(origins = "*")
@RestController
public class WaterController {
    private final WaterService service;
    public WaterController(WaterService service){
        this.service = service;
    }

    @PostMapping("/api/purifier-services")
    public String addWaterService(@RequestBody WaterEntity entity) {
        return service.add(entity);
    }

    @GetMapping ("/api/purifier-services")
    public List<WaterEntity> getAllW(){
        return service.getAllWts();
    }

    @GetMapping("/api/purifier-services/{id}")
    public WaterEntity getW(@PathVariable Long id) {
        return service.getWaterBI(id);
    }

    @PutMapping("/api/purifier-services/{id}")
    public WaterEntity updateWater(@RequestBody WaterEntity entity, @PathVariable Long id) {
        return service.updateWater(entity, id);
    }

    @DeleteMapping("/api/purifier-services/{id}")
    public String deleteWater(@PathVariable Long id) {
        return service.deleteWater(id);
    }
}
