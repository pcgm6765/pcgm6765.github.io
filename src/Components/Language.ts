export class Language{
    constructor(){

    }
    LanguagePackDict : Record<string, any> ={};
    async LanguageChange(szLanguage: string) : Promise<void> {
        this.LanguagePackDict[szLanguage]??=await fetch(`./LanguagePack/${szLanguage}.json`).then(res=>res.json());
        document.querySelectorAll<HTMLElement>("[data-i18n]").forEach(el=>{
            el.textContent=this.get(el.dataset.i18n!, szLanguage);
        });
        return;
    }

    get(szLanguageKey : string, szLanguage : string) : string {
        return szLanguageKey.split(".").reduce((o,k)=>o[k] , this.LanguagePackDict[szLanguage]);
    }
}