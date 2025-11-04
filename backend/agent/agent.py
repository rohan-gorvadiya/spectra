import psutil
import time
import wmi
import requests
import threading
from config import DJANGO_API_URL, SEND_INTERVAL
stop_event = threading.Event()

memory = {}
cpu = {}
gpu = {}

def main():
    import pythoncom
    pythoncom.CoInitialize()

    try:
        w = wmi.WMI()
    except Exception as e:
        print(f"[ERROR] Failed to initialize WMI: {e}")
        return

    try:
        # --- Memory ---
        mem = psutil.virtual_memory()
        memory["total"] = f"{mem.total / 1024**3:.2f} GB"
        memory["used"] = f"{mem.used / 1024**3:.2f} GB"
        memory["free"] = f"{mem.free / 1024**3:.2f} GB"
        memory["percentUsed"] = f"{mem.percent}"

        # --- CPU ---
        for c in w.Win32_Processor():
            cpu["name"] = c.Name.strip()
            cpu["cores"] = c.NumberOfCores
            cpu["logicalProcessors"] = c.NumberOfLogicalProcessors
            cpu["currentSpeed"] = f"{c.CurrentClockSpeed / 1000:.1f} GHz"
            cpu["maxSpeed"] = f"{c.MaxClockSpeed / 1000:.1f} GHz"
            cpu["utilization"] = f"{c.LoadPercentage}"

        # --- GPU ---
        for g in w.Win32_VideoController():
            gpu["name"] = g.Name
            gpu["version"] = g.DriverVersion
            gpu["videoProcessor"] = g.VideoProcessor
            gpu["ram"] = f"{g.AdapterRAM / 1024**3:.2f}"

    except Exception as e:
        print(f"[ERROR] Failed to collect system stats: {e}")


def get_stats():
    return {"memory": memory, "cpu": cpu, "gpu": gpu}

def send_stats():
    from config import AUTH_TOKEN
    if not AUTH_TOKEN:
        print("AUTH TOKEN IS STOLENNNNNN")
        return
    
    headers = {'Authorization': f"Token {AUTH_TOKEN}"}
    stats = get_stats()
    print(headers)
    print(stats)
    try:
        res = requests.post(DJANGO_API_URL, json=stats, headers=headers)
        print(f"sended {res.status_code}")
    except Exception as e:
        print('failed', e)

def start_sending():
    print(f"Agent started. Sending every {SEND_INTERVAL}s...")
    while not stop_event.is_set():
        main()
        send_stats()
        time.sleep(SEND_INTERVAL)

def stop_sending():
    stop_event.set()            
