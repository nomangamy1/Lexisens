#!/usr/bin/env bash
set -e

cd FRONTEND
npm ci
npm run build

cd ../BACKEND
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
FLASK_APP=run:app flask db upgrade
