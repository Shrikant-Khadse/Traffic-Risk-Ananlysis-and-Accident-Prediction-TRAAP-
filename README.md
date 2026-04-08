# TRAAP - Traffic Accident Risk Assessment and Prediction

A comprehensive full-stack application for real-time traffic accident risk prediction and alert management, combining machine learning with modern web technologies.

## Features

- Real-time traffic monitoring and risk assessment
- Accident prediction using machine learning models
- Interactive dashboard with charts and maps
- Alert system with WhatsApp notifications
- Weather integration and live traffic data
- Data logging and reporting capabilities

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS
- **Backend**: Node.js, Express, WebSocket, Twilio
- **ML Service**: Python, Flask, scikit-learn
- **Database**: CSV logging (predictions)

## Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 16 or higher) - [Download](https://nodejs.org/)
- **Python** (version 3.8 or higher) - [Download](https://python.org/)
- **Git** - [Download](https://git-scm.com/)

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd TRAAP
```

### 2. Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

### 3. ML Service Setup

Navigate to the ML service directory and install Python dependencies:

```bash
cd mlService
pip install -r requirements.txt
```

**Note**: Make sure you have a trained model file (`model.pkl`) in the `mlService` directory. If not, run the training script:

```bash
python train_model.py
```

### 4. Frontend Setup

Return to the root directory and install frontend dependencies:

```bash
cd ..
npm install
```

## Environment Configuration

Create a `.env` file in the `backend` directory with the following variables:

```env
PORT=5000
# Add your Twilio credentials for WhatsApp alerts
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=your_twilio_number
```

## Running the Application

You need to run three services simultaneously. Open three terminal windows:

### Terminal 1: ML Service
```bash
cd backend/mlService
python ml_server.py
```
The ML service will run on `http://127.0.0.1:5001`

### Terminal 2: Backend Server
```bash
cd backend
npm run dev
```
The backend will run on `http://localhost:5000`

### Terminal 3: Frontend
```bash
npm run dev
```
The frontend will run on `http://localhost:5173` (default Vite port)

## Usage

1. Open your browser and navigate to `http://localhost:5173`
2. The application will connect to the backend and ML services automatically
3. Use the sidebar to navigate between different sections:
   - Dashboard: Overview and statistics
   - Cities: City-specific data
   - Live Traffic: Real-time traffic monitoring
   - Accident Prediction: Risk assessment
   - Weather: Weather conditions
   - Alerts: Alert management
   - Reports: Data reports
   - Knowledge Base: Documentation
   - Settings: Application settings

## API Endpoints

### Backend API (`http://localhost:5000`)
- `GET /` - Health check
- `POST /predict` - Accident risk prediction
- WebSocket connection for real-time updates

### ML Service API (`http://127.0.0.1:5001`)
- `POST /predict` - ML-based risk prediction
- `GET /` - Service health check

## Data Files

- `backend/data/predictions_log.csv` - Logs all prediction requests
- `backend/mlService/traffic_accident_data.csv` - Training data
- `backend/mlService/model.pkl` - Trained ML model

## Development

### Frontend Development
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Backend Development
```bash
cd backend
npm run dev      # Start with nodemon (auto-restart)
npm start        # Start production server
```

### ML Service Development
```bash
cd backend/mlService
python ml_server.py  # Start Flask server
python train_model.py # Retrain the model
```

## Troubleshooting

1. **Port conflicts**: Make sure ports 5000, 5001, and 5173 are available
2. **ML model not found**: Ensure `model.pkl` exists in `backend/mlService/`
3. **Dependencies issues**: Try deleting `node_modules` and `package-lock.json`, then run `npm install` again
4. **Python environment**: Use a virtual environment if you encounter package conflicts

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.