// Import class
import {Language} from "./Components/Language.js";
import {Change} from "./Components/Change.js";

// Object of class
let chgChangeModule: Change = new Change();
let lanLanguageModule: Language = new Language();

// Button
let htmlHomeButton : HTMLElement =document.getElementById("HomeButton") as HTMLElement;
let htmlEducationButton : HTMLElement =document.getElementById("EducationButton") as HTMLElement;
let htmlExperienceButton : HTMLElement =document.getElementById("ExperienceButton") as HTMLElement;
let htmlGloryButton : HTMLElement=document.getElementById("GloryButton") as HTMLElement;
let htmlCertificateButton : HTMLElement =document.getElementById("CertificateButton") as HTMLElement;
let htmlContactButton : HTMLElement =document.getElementById("ContactButton") as HTMLElement;
let htmlChineseButton : HTMLElement =document.getElementById("ChineseButton") as HTMLElement;
let htmlEnglishButton : HTMLElement =document.getElementById("EnglishButton") as HTMLElement;
let htmlExpertiseButton1 : HTMLElement =document.getElementById("ExpertiseButton1") as HTMLElement;
let htmlExpertiseButton2 : HTMLElement =document.getElementById("ExpertiseButton2") as HTMLElement;
let htmlExpertiseButton3 : HTMLElement =document.getElementById("ExpertiseButton3") as HTMLElement;

// Click Method
function ContentChangeClick(e: MouseEvent): void{
    let htmlButton:HTMLElement =e.currentTarget as HTMLElement;
    let szButtonSection: string =htmlButton.dataset.target as string;
    if(szButtonSection==m_szCurrentContent){
        return;
    }
    chgChangeModule.ContentChange(szButtonSection);
    m_szCurrentContent=szButtonSection;
    return;
}

function LanguageChangeClick(e: MouseEvent): void {
    let htmlButton: HTMLElement=e.currentTarget as HTMLElement;
    let szLanguage: string=htmlButton.dataset.language as string;
    if(szLanguage==m_szCurrentLanguage){
        return;
    }
    lanLanguageModule.LanguageChange(szLanguage);
    m_szCurrentLanguage=szLanguage;
    localStorage.setItem("Language", szLanguage);
}

// Regist the event of content change
htmlHomeButton.addEventListener("click", ContentChangeClick);
htmlEducationButton.addEventListener("click", ContentChangeClick);
htmlExperienceButton.addEventListener("click", ContentChangeClick);
htmlGloryButton.addEventListener("click", ContentChangeClick);
htmlCertificateButton.addEventListener("click", ContentChangeClick);
htmlContactButton.addEventListener("click", ContentChangeClick);
htmlExpertiseButton1.addEventListener("click", ContentChangeClick);
htmlExpertiseButton2.addEventListener("click", ContentChangeClick);
htmlExpertiseButton3.addEventListener("click", ContentChangeClick);
htmlChineseButton.addEventListener("click", LanguageChangeClick);
htmlEnglishButton.addEventListener("click", LanguageChangeClick);

// Global Variable
let m_szCurrentContent: string="HomeSection";
let m_szCurrentLanguage: string;

// Main Thread
function Main() : void {
    if(localStorage.getItem("Language")!=null) {
        m_szCurrentLanguage=localStorage.getItem("Language") as string;
    }
    else {
        m_szCurrentLanguage="en";
        localStorage.setItem("Language", "en");
    }

    // Initialize page
    lanLanguageModule.LanguageChange(m_szCurrentLanguage);
    chgChangeModule.ContentChange("HomeSection");
}

// Main Thread activate
Main();


