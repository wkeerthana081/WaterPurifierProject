package com.example.demo.Service;
import org.springframework.stereotype.Service;
import com.example.demo.DAO.WaterDAO;
import com.example.demo.Model.WaterEntity;
import java.util.List;


@Service
public class WaterService {
    private final WaterDAO dao;
    public WaterService(WaterDAO dao){
        this.dao = dao;
    }
    
    public String add(WaterEntity entity) {
        dao.save(entity);
        return "Water service added successfully";
    }

    public List<WaterEntity> getAllWts(){
        return dao.getAllWaterservice();
    }

    public WaterEntity getWaterBI(Long id){
        return dao.getWaterById(id);
    }

    public WaterEntity updateWater(WaterEntity entity, Long id) {
        return dao.updateWater(entity, id);
    }

    public String deleteWater(Long id) {
        return dao.deleteWater(id);
    }
}
