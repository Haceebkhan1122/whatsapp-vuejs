<template>
    <div class="transertodr addHistory">
        <div class="headerTransfer">
            <span  @click="handleClose">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M6.4 19L5 17.6L10.6 12L5 6.4L6.4 5L12 10.6L17.6 5L19 6.4L13.4 12L19 17.6L17.6 19L12 13.4L6.4 19Z" fill="white"/>
                </svg>
            </span>
            <p>Add Medical History </p>
        </div>
        <div class="boxtd"> 
            <form  @submit.prevent>
                <div class="form-group mb-3">
                    <label>Presenting Complaint*</label>
                    <textarea class="form-control" placeholder="Fever for 3 days, abdominal pain, severe headaches with nausea and vomiting."></textarea>
                </div>
                <div class="form-group mb-3">
                    <label>History of Presenting Complaint* </label>
                    <textarea class="form-control" placeholder="Past Medical History"></textarea>
                </div>

                <div class="form-group mb-3">
                    <label>Past Medical History* </label>
                    <textarea class="form-control" placeholder="Past Medical History"></textarea>
                </div>

                <div class="form-group mb-3">
                    <label>Past Surgical History </label>
                    <textarea class="form-control" placeholder="Past Surgical History"></textarea>
                </div>

                <div class="form-group mb-3">
                    <label>Current Medications</label>
                    <textarea class="form-control" placeholder="Medications"></textarea>
                </div>

                <div class="form-group mb-3">
                    <label>Allergies </label>
                    <textarea class="form-control" placeholder="Allergic to Penicillin (rash, itching)"></textarea>
                </div>

               
                <div class="bottomBtn">
                    <button type="button" >Done</button>
                </div>
            </form>
            
        </div>
    </div>
    

</template>
<script setup> 
import { ref } from 'vue'

import profile from '@/assets/images/profile.png'
import { useAddMedicalHistory } from '@/stores/aiResponse'
  

const addMedicalHis = useAddMedicalHistory()
const handleClose = () => {
  addMedicalHis.closeAddMedicalHistory() 
}
 

</script>
<style scoped>
     .reasonBoxes{
        position: relative;margin-bottom: 10px;
     }   
     .reasonBoxes label{padding-left: 27px;}   
     .reasonBoxes input{
        position: absolute;
        left: 0;
        width: 100%;
        z-index: 999;
         opacity: 0;
        height : 100%;
        top: 0;
    }   
     .reasonBoxes input + label{
        color: #000;
        font-family: "Satoshi-Regular";
        font-size: 14px!important;
        font-style: normal;
        font-weight: 400;
        line-height: normal;
     }   
     .reasonBoxes input + label:before{content: '';
    
        width: 24px;
    height: 24px;
    position: absolute;
    left: 0;
    top: 0;
background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'%3E%3Cg clip-path='url(%23clip0_247_6941)'%3E%3Cpath d='M19 5V19H5V5H19ZM19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z' fill='%2397A9BD'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_247_6941'%3E%3Crect width='24' height='24' fill='white'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E");
}   
     .reasonBoxes input:checked + label{}   
     .reasonBoxes input:checked + label:before{content: '';
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'%3E%3Cg clip-path='url(%23clip0_224_18718)'%3E%3Cpath d='M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z' fill='%2319B3B5'/%3E%3Cpath d='M16.5802 7.58008L17.9902 9.00008L9.99023 17.0001L5.99023 13.0101L7.41023 11.6001L9.99023 14.1701L16.5802 7.58008Z' fill='white'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_224_18718'%3E%3Crect width='24' height='24' fill='white'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E");
}   
.boxtd{
    padding:   20px;
}
.transertodr{  
    position: absolute;
    width: 100%;
    height: 100%;
    background: #fff;
}
.headerTransfer{   
    padding: 0 20px; height: 60px;
    background: #0F345A;
    display: flex ;
    align-items: center;
    gap: 16px;
    color: #fff;}
.headerTransfer p{
    color: #FFF;
font-family: "Satoshi-Bold";
font-size: 16px;
font-style: normal;
font-weight: 700;
line-height: 19.2px; /* 120% */
margin: 0;
}
.headerTransfer span{cursor: pointer;}

.userProfile {
    display: inline-flex;
    padding: 10px 20px;
    align-items: center;
    gap: 12px;
    border-radius: 16px;
    border: 1px solid #19B3B5;
    width: 0100%;
}

.userProfile .uImg {
    width: 60px;
    height: 60px;
    aspect-ratio: 1/1;
}
.userProfile .uImg img{
    width: 100%;
    height: 100%;
    border-radius: 100px;
}
.userProfile .userD {
    width: 176px;
}
h4.viewtext {
    color: #758EA9;
       font-family: "Satoshi-Regular";

    font-size: 12px;
    font-style: italic;
    font-weight: 400;
    line-height: normal;
}
.userProfile .userD h6 {
    color: #0F345A;
    font-family: "Satoshi-Medium";
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 19.2px; /* 120% */
    margin-bottom: 2px;
}

.userProfile .userD p {
    color: #758EA9;
    font-family: "Satoshi-Regular";
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    margin: 0;
}
.boxtd form input{}
.boxtd form select{ 
height: 42px;
padding: 8px 12px; 
gap: 10px;
flex-shrink: 0;
align-self: stretch;
border-radius: 8px;
background: #E1EBF4;
color: #758EA9;
font-family: "Satoshi-Regular";
font-size: 14px;
font-style: normal;
font-weight: 400;
line-height: normal;
}
.boxtd form textarea{
    display: flex;
height: 60px!important;
padding: 8px 12px;
align-items: flex-start;
gap: 10px;
border-radius: 8px;
border: 1px solid #E1EBF4;
resize: none;

color: #758EA9;
font-family: "Satoshi-Regular";
font-size: 12px;
font-style: normal;
font-weight: 400;
line-height: normal;
}
.boxtd form label{
    color: #0F345A;
font-family: "Satoshi-Regular";
font-size: 12px;
font-style: normal;
font-weight: 400;
line-height: normal;
}
.bottomBtn {
    height: 60px;
    background: #FFF;
    box-shadow:initial;
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    text-align: center;
}

.bottomBtn button {
    display: flex;
    width: 319px;
    height: 40px;
    padding: 16px 10px;
    justify-content: center;
    align-items: center;
    gap: 8px;
    border-radius: 82.873px;
    background: linear-gradient(270deg, rgba(24, 162, 165, 0.50) 0%, rgba(155, 249, 218, 0.50) 100%), #19B3B5;
    color: #FFF;
    text-align: center;
    font-family: "Satoshi-Medium";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    border: 0;
    line-height: 19.2px; /* 137.143% */
    margin-top: 10px;
    margin-left: auto;
    margin-right: auto;
}
</style>