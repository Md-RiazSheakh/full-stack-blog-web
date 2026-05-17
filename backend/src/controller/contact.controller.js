const contactModel = require("../models/Contact.model");

async function getContact(req,res) {
    const getData = await contactModel.find({})
    res.status(200).json({
        msg:"contact get",
        contact:getData
    })
}

async function contactPost(req,res) {
    const {name,email,phone,message} = req.body;

    if (!name,!email,!phone,!message) {
        return res.status(400).json({
            msg:"all field are required"
        })
    }

    const contact = await contactModel.create({
        name,email,phone,message
    })

    res.status(200).json({
        msg:"contact post successfully",
        contact:contact
    })
}

async function deleteContact(req,res) {
    const contactId = req.params.id
    const contact = await contactModel.deleteOne({_id:contactId})
    res.status(200).json({
        msg:"delete contact",
        contact:contact
    })
}

module.exports = {contactPost,getContact,deleteContact}