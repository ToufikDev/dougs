import { INestApplication } from "@nestjs/common";

export default function setupCors(app: INestApplication) {
    console.log("setupCors");
    app.enableCors({
        origin: [
            "http://localhost:8101",
            "http://localhost:8100",
            "http://localhost:4200",
            "http://localhost:4001",
            "https://localhost",
            "capacitor://localhost",
            "ionic://localhost",
            "http://192.168.1.12:8100",
            "https://marker-dev-5a3b0.web.app",
            "https://marker.constel.app"
        ],
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
        credentials: true,
    });

    app.use((req, res, next) => {
        res.header('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE');
        res.header('Access-Control-Allow-Headers', 'Content-Type, Accept');
        next();
    });
}