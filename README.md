# OrganicCropAdvisor — Demo

Gigifying Farming – Reimagining the Future of Agricultural Work.

## Overview
This is a full-stack application that predicts crop yield, recommends crops/fertilizers, and generates micro-gigs for farmers.

## Tech Stack
- **Frontend**: Next.js, TailwindCSS, Lucide Icons
- **Backend**: FastAPI, Python, Scikit-learn
- **Database**: PostgreSQL (configured in docker-compose)
- **AI/ML**: MobileNetV2 (simulated), Tesseract OCR

## Prerequisites
- Docker & Docker Compose (Recommended)
- OR Node.js 18+ and Python 3.9+

## Quick Start (Docker)
1. Run the application:
   ```bash
   docker-compose up --build
   ```
2. Open [http://localhost:3000](http://localhost:3000)

## Manual Setup
### Backend
1. `cd backend`
2. `pip install -r requirements.txt`
3. Install Tesseract OCR (required for PDF processing)
4. `uvicorn main:app --reload`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`

## Features
- **Crop Prediction**: Estimates yield based on region and acres.
- **Recommendation Engine**: Suggests best crops based on soil parameters.
- **Micro-Gigs**: Generates verifiable tasks for farmers.
- **File Analysis**: Supports Image and PDF analysis.
