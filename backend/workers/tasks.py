from celery import shared_task
import time

@shared_task
def generate_video(params: dict):
    # Simulate a render job
    time.sleep(1)
    return {
        'status': 'queued',
        'prompt': params.get('prompt'),
        'duration': params.get('duration', 5),
    }
