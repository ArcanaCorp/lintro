"use client";
import {useState} from "react";
import {getSteps} from "../utils/onboardingUtils";
export function useOnboarding(){
 const [currentStep,setCurrentStep]=useState(0);
 const [formData,setFormData]=useState({pageType:"landing",brandName:"",slug:"",description:"",logoUrl:"",coverUrl:"",whatsapp:"",email:"",instagram:"",website:"",primaryColor:"#06f988",title:"",subtitle:"",buttonText:"Contáctanos",buttonUrl:""});
 const steps=getSteps(formData.pageType);
 const onChoosePage=value=>setFormData(prev=>({...prev,pageType:value}));
 const updateField=event=>{const {name,value}=event.target;let next=value;if(name==="slug")next=value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9-]/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,"");setFormData(prev=>({...prev,[name]:next}));};
 return {currentStep,formData,steps,onChoosePage,updateField,nextStep:()=>setCurrentStep(v=>Math.min(v+1,steps.length-1)),previousStep:()=>setCurrentStep(v=>Math.max(v-1,0))};
}
