// Header Style Start
let elHeader = document.createElement("header")
let elContainerDiv = document.createElement("div")


let elLogolink = document.createElement("a")
let elLogoimg = document.createElement("img")

let navberList = ["FAQ", "Docs","intergations", "Pricing"]
let elNavbar = document.createElement("nav")

navberList.forEach(item => {
    let elNavLink = document.createElement("a")
    elNavLink.href = "/"
    elNavLink.textContent = item
    elNavLink.className = "text-[#535479] text-[13px] font-narmal leading-[24px] tracking-[0.14px] hover:text-[#030122] active:opacity-50"
    elNavbar.appendChild(elNavLink)
})

let elAuthBtnWrapper = document.createElement("div")
let elLoginBtn = document.createElement("button")
let elSingUpBtn = document.createElement("button")

elHeader.className = "site-header py-[28px] bg-white shadow-[0px_48px_96px_0px_#423E790F]"
elContainerDiv.className = "containers flex items-center justify-between "


elLogoimg.href = "/"
elLogoimg.src = "./images/Logo.svg"
elLogoimg.alt = "Logo img"
elLogoimg.width = "157"
elLogoimg. height= "24"

elNavbar.className = "flex items-center  gap-[44px]"

elAuthBtnWrapper.className = "flex items-center gap-[32px]"
elLoginBtn.type = "button"
elLoginBtn.className = "text-[13px] text-[#535479] leading-[24px] tracking-[0.14px]"
elLoginBtn.textContent = "Login"
elSingUpBtn.type = "button"
elSingUpBtn.className = "cursor-pointer text-[14px] border-[1px]  border-transparent duration-300 text-[#FFFFFF] bg-[#0E0B3D] leading-[16.1px] py-[8px] px-[28px] rounded-[40px] hover:bg-[#FFFFFF] hover:border-[1px] hover:border-[#030122] hover:text-[#030122] active:opacity-40"
elSingUpBtn.textContent = "Sing up"


document.body.appendChild(elHeader)
elHeader.appendChild(elContainerDiv)

elContainerDiv.appendChild(elLogolink)
elLogolink.appendChild(elLogoimg)

elContainerDiv.appendChild(elNavbar)

elContainerDiv.appendChild(elAuthBtnWrapper)
elAuthBtnWrapper.appendChild(elLoginBtn)
elAuthBtnWrapper.appendChild(elSingUpBtn)

// Header Style end


// Section style start
let elMain = document.createElement("main")
let elSection = document.createElement("section")
let elSectionContainer = document.createElement("div")
let elDivWithe = document.createElement("div")

let elStrong = document.createElement("strong")
let elH1 = document.createElement("h1")
let elP = document.createElement("p")
let elSectionBtn = document.createElement("button")

elStrong.textContent = "COLLECT FORM SUBMISSIONS"
elH1.textContent = "Get emails and messages from your HTML form"
elP.textContent = "Code your own HTML form and style it, then point your form to formcarry to get email notifications, upload files, block spam and integrate with other apps."

elSectionContainer.className = "containers flex justify-center"
elSection.className = "pt-[106px] pb-[407px]"
elDivWithe.className = "flex flex-col items-center justify-center w-[750px]  text-center "
elStrong.className = "text-[14px] font-bold leading-[24px] tracking-[0.28px] uppercase text-[#1463FF] mb-[12px]"
elH1.className = " text-[54px] leading-[72px] tracking-[2.56px] text-[#0E0B3D] mb-[14px]"
elP.className = "text-[16px] leading-[36px] tracking-[0.18px] text-[#0E0B3D] mb-[68px] "

elSectionBtn.type = "button"
elSectionBtn.textContent = "Get Started"
elSectionBtn.className = "cursor-pointer duration-300  py-[12px] px-[32px] border-[1px] border-transparent bg-[#030122] text-[#FFFFFF]  text-[13px] leading-[24px] tracking-[0.28] rounded-[50px]  shadow-[0px_1px_2px_0px_#71749814] hover:bg-[#FFFFFF] hover:border-[1px] hover:border-[#030122] hover:text-[#030122] active:opacity-40 "


document.body.appendChild(elMain)
elMain.appendChild(elSection)
elSection.appendChild(elSectionContainer)
elSectionContainer.appendChild(elDivWithe)

elDivWithe.appendChild(elStrong)
elDivWithe.appendChild(elH1)
elDivWithe.appendChild(elP)
elDivWithe.appendChild(elSectionBtn)

// Section style end



// Footer style start

let elFooter = document.createElement("footer")
let elFooterContainer = document.createElement("div")
let elFooterDiv = document.createElement("div")
let elFooterP = document.createElement("p")
let elUl = document.createElement("ul")
let elLi = document.createElement("li")
let elFooterLink = document.createElement("a")
let elImgdiv = document.createElement("div")

elFooter.className = "pb-[32px]"
elFooterContainer.className = "containers"
elFooterDiv.className = "bg-[#F7F9FC] p-[24px] rounded-[12px] flex items-center justify-between"
elFooterP.textContent = "formcarry. all rights reserved"
elFooterP.className = "text-[#535479] text-[13px] leading-[24px] tracking-[0.14px]"
elUl.className = "flex items-center  gap-[20px] text-[#535479] text-[13px] leading-[24px] tracking-[0.14px]"
elImgdiv.className = "flex items-center gap-[24px]"

let elFooterList = ["Terms of Service","Privacy Policy"]
let elFooterListImg = ["./images/Footer-img.svg","./images/Footer-img2.svg","./images/Footer-img3.svg"]


elFooterList.forEach(item => {
    let elFooterA = document.createElement("a")
    elFooterA.href = "/"
    elFooterA.textContent = item
    elFooterA.className = "text-[13px] text-[#535479] leading-[24px] tracking-[0.14px] hover:text-[#030122]"
    elUl.appendChild(elFooterA)
})

elFooterListImg.forEach(item =>{
    let elFooterImg = document.createElement("img")
    elFooterImg.href = "/"
    elFooterImg.src = item
    elFooterImg.alt = "Footer img"
    elFooterImg.width = "32"
    elImgdiv.appendChild(elFooterImg)
})


document.body.appendChild(elFooter)
elFooter.appendChild(elFooterContainer)
elFooterContainer.appendChild(elFooterDiv)

elFooterDiv.appendChild(elFooterP)
elFooterDiv.appendChild(elUl)
elUl.appendChild(elLi)
elFooterDiv.appendChild(elImgdiv)
