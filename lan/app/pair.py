import sys
import cv2
import numpy as np
value=sys.stdin.read().strip()
for level in (1,0,2):
    params=cv2.QRCodeEncoder_Params()
    params.correction_level=level
    pixels=cv2.QRCodeEncoder_create(params).encode(value)
    image=cv2.resize(np.pad(pixels,5,constant_values=255),None,fx=11,fy=11,interpolation=cv2.INTER_NEAREST)
    if cv2.QRCodeDetector().detectAndDecode(image)[0]==value:
        sys.stdout.buffer.write(cv2.imencode(".png",image)[1].tobytes())
        break
else:
    sys.exit(1)
