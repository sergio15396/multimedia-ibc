document.addEventListener('DOMContentLoaded', function () {
    // Zoom de imágenes
    const images = document.querySelectorAll(".galeria img");
    const zoomControls = document.querySelector(".zoom-controls");
    var currentScale = 1.2;
    const scaleStep = 0.2;
    const maxScale = 1.6;
    const minScale = 0.8;

    images.forEach(img => {
        img.addEventListener("click", function (e) {
            // Si ya hay una imagen ampliada y no es la misma que se ha clicado, no se amplía la imagen clicada
            if (document.querySelector('.zoomed') && !this.classList.contains('zoomed')) {
                return;
            }

            // Si se ha clicado en la imagen ampliada, se desamplía
            if (this.classList.contains('zoomed')) {
                this.classList.remove('zoomed');
                zoomControls.classList.remove('active');
                currentScale = 1.2;
                this.style.transform = '';
                // Si se ha clicado en una imagen no ampliada, se amplía
            } else {
                document.querySelectorAll('.zoomed').forEach(zoomedImg => {
                    zoomedImg.classList.remove('zoomed');
                    zoomedImg.style.transform = '';
                });
                this.classList.add('zoomed');
                zoomControls.classList.add('active');
                this.style.transform = `translate(-50%, -50%) scale(${currentScale})`;
            }
        });
    });

    document.getElementById('zoom-in-modal').addEventListener('click', (e) => {
        const zoomedImg = document.querySelector('.zoomed');
        // Se amplía la imagen si no se ha alcanzado el máximo de ampliación al pulsar el botón de zoom in
        if (zoomedImg && currentScale < maxScale) {
            currentScale += scaleStep;
            zoomedImg.style.transform = `translate(-50%, -50%) scale(${currentScale})`;
        }
    });

    document.getElementById('zoom-out-modal').addEventListener('click', (e) => {
        const zoomedImg = document.querySelector('.zoomed');
        // Se desamplía la imagen si no se ha alcanzado el mínimo de ampliación al pulsar el botón de zoom out
        if (zoomedImg && currentScale > minScale) {
            currentScale -= scaleStep;
            zoomedImg.style.transform = `translate(-50%, -50%) scale(${currentScale})`;
        }
    });

    document.addEventListener('click', function (e) {
        // Si se ha clicado en una imagen no ampliada y hay una imagen ampliada, no se desamplía la imagen clicada
        if (document.querySelector('.zoomed') && e.target.matches('.galeria img:not(.zoomed)')) {
            return;
        }

        // Si se ha clicado fuera de una imagen o de los controles de zoom, se desamplía la imagen ampliada
        if (!e.target.matches('.galeria img') && !e.target.closest('.zoom-controls')) {
            document.querySelectorAll('.zoomed').forEach(img => {
                img.classList.remove('zoomed');
                img.style.transform = '';
            });
            zoomControls.classList.remove('active');
            currentScale = 1.2;
        }
    });

    // Cambio automático de audio
    const audioPlayer = document.getElementById('audio-player');
    const prevTrackBtn = document.getElementById('prev-track');
    const nextTrackBtn = document.getElementById('next-track');
    // Se inicializa la pista actual
    var currentTrack = 0;
    // Se definen las pistas de audio y sus nombres
    const audioTracks = [
        './multimedia/audio/Somebodys Watching Me.mp3',
        './multimedia/audio/Photograph.mp3',
        './multimedia/audio/Save a Prayer.mp3',
        './multimedia/audio/I Want to Know What Love Is.mp3',
        './multimedia/audio/Eye of the Tiger.mp3',
    ];
    const trackNames = [
        'Rockwell - Somebody\'s Watching Me',
        'Photograph - Def Leppard',
        'Duran Duran - Save a Prayer',
        'Foreigner - I Want to Know What Love Is',
        'Survivor - Eye of the Tiger',
    ];

    audioPlayer.volume = 0.25;
    // Se actualiza el nombre de la pista actual
    updateTrackName();

    audioPlayer.addEventListener('ended', () => {
        currentTrack = (currentTrack + 1) % audioTracks.length; // Se cambia a la siguiente pista, 
        // el % permite que se vuelva a la primera pista al llegar a la última
        audioPlayer.src = audioTracks[currentTrack]; // Se carga la nueva pista
        audioPlayer.load();
        updateTrackName();
        audioPlayer.play();
    });

    // Se actualiza el nombre de la pista actual
    function updateTrackName() {
        document.getElementById('track-name').textContent = trackNames[currentTrack];
    }

    // Se cambia de pista al pulsar los botones de cambio de pista 
    function changeTrack(direction) {
        if (direction === 'next') {
            currentTrack = (currentTrack + 1) % audioTracks.length;
        } else {
            currentTrack = (currentTrack - 1 + audioTracks.length) % audioTracks.length;
        }
        audioPlayer.src = audioTracks[currentTrack];
        audioPlayer.load();
        updateTrackName();
        audioPlayer.play();
    }

    prevTrackBtn.addEventListener('click', () => changeTrack('prev'));
    nextTrackBtn.addEventListener('click', () => changeTrack('next'));

    const videoPlayer = document.querySelector('video');
    videoPlayer.volume = 0.25;
});
