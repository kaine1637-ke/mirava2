from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from workers.tasks import generate_video

@api_view(['GET'])
def health(request):
    return Response({'status': 'ok'})

@api_view(['GET'])
def workers(request):
    # NOTE: Replace this mock with your DB-backed data
    user_id = request.GET.get('user_id')
    sample = []
    statuses = ['RUNNING','IDLE','SUSPENDED','OFFLINE']
    for i in range(1, 21):
        sample.append({
            'id': f'w{i}',
            'name': f'worker-{i:03d}',
            'server': f'srv-{100 + (i % 4)}',
            'status': statuses[i % len(statuses)],
            'level': 24,
            'ageDays': 1 + (i % 4),
            'activity': 'FARMING (BREAKING)' if i % 2 else 'IDLE',
            'gemsPerMin': 600 + (i*7) % 200 if i % 2 else None,
            'pingMs': 500,
            'gems': 15000 + i*321,
            'malady': 'None' if i % 3 == 0 else 'Grumbleteeth (reduced speed)',
            'inventory': f"{20 + (i%10)}/56",
        })
    return Response({'workers': sample, 'user_id': user_id})

@api_view(['POST'])
def queue_video_job(request):
    payload = request.data or {}
    prompt = payload.get('prompt')
    duration = payload.get('duration', 5)
    if not prompt:
        return Response({'detail': 'prompt is required'}, status=status.HTTP_400_BAD_REQUEST)
    task = generate_video.delay({'prompt': prompt, 'duration': duration})
    return Response({'queued': True, 'job_id': task.id})
