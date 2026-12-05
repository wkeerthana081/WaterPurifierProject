package com.example.demo.DAO;

import org.springframework.stereotype.Component;

import com.example.demo.Repository.WaterRepository;
import com.example.demo.Model.WaterEntity;
import java.util.List;

@Component 
public class WaterDAO {
    private final WaterRepository repository;
    public WaterDAO(WaterRepository repository){
        this.repository = repository;
    }

    public WaterEntity save(WaterEntity entity){
        return repository.save(entity);
    }

    public List<WaterEntity> getAllWaterservice(){
        return repository.findAll();
    }

    public WaterEntity getWaterById(Long id){
        return repository.findById(id).get();
    }

    public WaterEntity updateWater(WaterEntity entity, Long id) {

    WaterEntity oldData = repository.findById(id).orElseThrow();

    oldData.setCustomerName(entity.getCustomerName());
    oldData.setServiceCost(entity.getServiceCost());
    oldData.setPhone(entity.getPhone());
    oldData.setPurifierBrand(entity.getPurifierBrand());
    oldData.setPurifierModel(entity.getPurifierModel());
    oldData.setServiceDate(entity.getServiceDate());
    oldData.setServiceStatus(entity.getServiceStatus());
    oldData.setServiceType(entity.getServiceType());

    return repository.save(oldData);
    }

    public String deleteWater(Long id) {

    WaterEntity oldData = repository.findById(id).orElseThrow();

    repository.delete(oldData);

        return "Water Service Deleted Successfully";
    }


}