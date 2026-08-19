import React, { useState } from 'react'
import { api } from '../../services/api';

const test = () => {
    const [formData, setFormData] = useState({
        nin: "",
        fullname: "",
        phoneNumber: "",
        passWord: ""
    })

    const handlesubmit = async (e)=>{
        e.preventDefault();
        const FormData = await api.post('/register') =>{
            ...formData,
            formData.nin ? formData.nin,
            formData.fullname ? formData.fullname,
            formData.phoneNumber ? formData.phoneNumber,
            formData.passWord ? formData.passWord,
        }

        handchange = (e)=>{
            ...prev,
        }
    }
  return (
    <div>test</div>
  )
}

export default test