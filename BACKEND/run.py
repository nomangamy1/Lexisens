import os 
from lexisens import lexisens


import logging
app = lexisens()
if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(debug= True, host='0.0.0.0', port=port)

    logging.basicConfig(level=logging.INFO)
    logging.info("Starting the application...")

    try:
        app.run(debug=True, host='0.0.0.0', port=port)
    except Exception as e:
        logging.error(f"An error occurred: {e}")
    finally:
        logging.info("Shutting down the application. Cleanup if necessary.")
        for rule in app.url_map.iter_rules():
            print(rule)