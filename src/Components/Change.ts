import {Indicator} from "./Indicator.js";
export class Change{
    private IndicatorChangeModule:Indicator;
    constructor(){
        this.IndicatorChangeModule=new Indicator();
    }
    ContentChange(szTargetSection: string): void{
        //let htmlCurrentSection: HTMLElement=document.querySelector(`section[id=${szCurrentSection}]`) as HTMLElement;
        let htmlAllSectionArray=document.querySelectorAll("section");
        let htmlAllButtonArray=document.querySelectorAll("button.NavBoxButton");
        let htmlTargetSection:HTMLElement=document.querySelector(`section[id=${szTargetSection}]`) as HTMLElement;
        let htmlTargetButton:HTMLElement=document.querySelector(`button[data-target=${szTargetSection}]`) as HTMLElement;

        this.IndicatorChangeModule.IndicatorChange(htmlTargetButton);

        htmlAllSectionArray.forEach((htmlSection:HTMLElement)=>{
            htmlSection.style.display="none";
        });
        htmlAllButtonArray.forEach((htmlButton : Element)=>{
            htmlButton.classList.remove("Selected");
        });
        htmlTargetSection.style.display="block";
        htmlTargetButton.classList.add("Selected");
    }
}