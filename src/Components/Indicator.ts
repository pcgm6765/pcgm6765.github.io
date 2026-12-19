export class Indicator{
    private  m_heIndicator:HTMLElement;
    private m_robResizeObserver: ResizeObserver;
    private m_btnTargetButton:HTMLElement;
    constructor(){
        this.m_heIndicator=document.getElementById("Indicator") as HTMLElement;
        this.m_btnTargetButton=document.getElementById("HomeButton") as HTMLElement;
        this.m_robResizeObserver=new ResizeObserver(()=> {
            this.Update(this.m_btnTargetButton);
        });

        document.querySelectorAll("button.NavBoxButton").forEach(btnNavButton=>{
            this.m_robResizeObserver.observe(btnNavButton);
        });
        window.addEventListener("resize", ()=>{
            this.Update(this.m_btnTargetButton);
        });
    }

    public IndicatorChange(btnTargetButton: HTMLElement): void {
        this.m_btnTargetButton=btnTargetButton;
        this.Update(this.m_btnTargetButton);
    }

    private Update(btnTargetButton:HTMLElement):void {
        const dButtonLeft:number=btnTargetButton.offsetLeft;
        const dButtonTop:number=btnTargetButton.offsetTop;
        const dButtonWidth:number=btnTargetButton.offsetWidth;
        const dButtonHeight:number=btnTargetButton.offsetHeight;

        this.m_heIndicator.style.width=`${dButtonWidth/2}px`;
        this.m_heIndicator.style.left=`${dButtonLeft+dButtonWidth/4}px`;
        this.m_heIndicator.style.top=`${dButtonTop+dButtonHeight}px`;
    }
}