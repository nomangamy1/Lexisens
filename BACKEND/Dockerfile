FROM python:3.10-slim 

COPY  requirements.txt ./

RUN pip install --no-cache-dir -r requirements.txt 

COPY . .

EXPOSE  5000

ENV FLASK_APP =lexisens.lexisens.py 

CMD  ["flask","run",'--host=0.0.0.0']