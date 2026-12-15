import os
import logging
from lexisens import lexisens

logging.basicConfig(level=logging.INFO)
app = lexisens()

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(debug=app.debug, host="0.0.0.0", port=port)