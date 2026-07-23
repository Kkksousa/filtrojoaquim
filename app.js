const camera = document.getElementById("camera");
const trocar = document.getElementById("trocarCamera");
const tirar = document.getElementById("tirarFoto");
const canvas = document.getElementById("canvas");
const flash = document.getElementById("flash");
const moldura = document.getElementById("moldura");

let stream;
let frontal = false;

async function iniciarCamera() {

    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }

    stream = await navigator.mediaDevices.getUserMedia({

        video: {

            facingMode: frontal ? "user" : "environment",

            width: { ideal: 1920 },
            height: { ideal: 1080 }

        },

        audio: false

    });

    camera.srcObject = stream;

}

trocar.onclick = () => {

    frontal = !frontal;

    iniciarCamera();

};

tirar.onclick = () => {

    alert("Cliquei!");

    flash.style.opacity = "1";

    setTimeout(() => {

        flash.style.opacity = "0";

        capturar();

    },120);

};

function capturar(){

    const larguraTela = window.innerWidth;
    const alturaTela = window.innerHeight;

    canvas.width = larguraTela;
    canvas.height = alturaTela;

    const ctx = canvas.getContext("2d");

    const videoW = camera.videoWidth;
    const videoH = camera.videoHeight;

    const escala = Math.max(

        larguraTela / videoW,
        alturaTela / videoH

    );

    const larguraDesenhada = videoW * escala;
    const alturaDesenhada = videoH * escala;

    const x = (larguraTela - larguraDesenhada) / 2;
    const y = (alturaTela - alturaDesenhada) / 2;

    if(frontal){

        ctx.save();

        ctx.translate(larguraTela,0);

        ctx.scale(-1,1);

        ctx.drawImage(

            camera,

            larguraTela - x - larguraDesenhada,
            y,

            larguraDesenhada,
            alturaDesenhada

        );

        ctx.restore();

    }else{

        ctx.drawImage(

            camera,

            x,
            y,

            larguraDesenhada,
            alturaDesenhada

        );

    }

    const img = new Image();

    img.onload = ()=>{

        ctx.drawImage(

            img,

            0,
            0,

            larguraTela,
            alturaTela

        );

        const link = document.createElement("a");

        link.download = `joaquim-${Date.now()}.png`;

        link.href = canvas.toDataURL("image/png",1);

        link.click();

    }

    img.src = moldura.src;

}

iniciarCamera();