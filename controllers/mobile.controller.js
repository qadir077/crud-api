const Mobile = require("../models/mobile.model");


const createMobile = async (req, res) => {

    try{
        const mobile = await Mobile.insertMany(req.body);
        res.status(201).json({
            success: true,
            message: "mobile created sucessfully",
            data: mobile,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }

};

const getAllMobiles = async (req, res) => {
    try{
        const mobiles = await Mobile.find();
        res.status(200).json({
            success: true,
            total: mobiles.length,
            data: mobiles,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getMobileByID = async (req, res) => {
    try {
        const {id} = req.params;
        const mobile = await Mobile.findById(id);

        if (!mobile) {
            return res.status(404).json ({
                success: false,
                message: "Mobile not found",
            });
        }

        res.status(200).json({
            success: true,
            data: mobile,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const updateMobile = async (req, res) => {
   try{
    const {id} = req.params;
    const mobile = await Mobile.findByIdAndUpdate(id, req.body );
    id, 
    {
        new: true,
        runValidators: true,
    }
    if(!mobile){
        return res.status(404).json({
            success: false,
            message: "Mobile not found",
        });
    }
    res.status(200).json({
        success: true,
        message: "Mobile updated successfully",
    });
   } catch (error) {
    res.status(500).json({
        success: false,
        message: error.message,
    });
   }
};

const deleteMobile = async (req, res) =>{
    try{
    const {id} = req.params;
    const mobile = await Mobile.findByIdAndDelete(id);

    if(!mobile){
        return res.status(404).json({
            success: false,
            message: "Mobile not found...",
        });
    }
    res.status(200).json({
        success: true,
        message: "Mobile deleted successfully...",
    })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};




module.exports = {
    createMobile,
    getAllMobiles,
    getMobileByID,
    updateMobile,
    deleteMobile
};