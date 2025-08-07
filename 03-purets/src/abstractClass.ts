abstract class takePhoto {
    constructor(
        public cameraMode: string,
        public filter: string,
    ) {}

    abstract getSepia(): void
    getReelTime(): number {  
        //some complex conclusion   
        return 5; 
    }
}


class Instargram extends takePhoto{
    constructor(
        public cameraMode: string,
        public filter: string,
        public burst: number
    ) {
        super(cameraMode, filter);
    }

    getSepia(): void {
        console.log('Sepia effect applied');
    }
}


// const vr = new takePhoto('portrait', 'sepia', 3);

// vr.getReelTime

