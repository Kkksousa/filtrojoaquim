const camera = document.getElementById("camera");

async function iniciarCamera() {

    try {

        const stream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: "environment"
            },
            audio: false
        });

        camera.srcObject = stream;

    } catch (erro) {

        alert("Não foi possível acessar a câmera.");

        console.error(erro);

    }

}

iniciarCamera();