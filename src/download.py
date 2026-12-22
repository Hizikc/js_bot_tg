import os
import yt_dlp
from db import get_pending, mark_done

if os.path.exists('.env'):
    for line in open('.env'):
        if line.startswith('PROXY_URL='):
            os.environ['PROXY_URL'] = line.split('=', 1)[1].strip().strip('"\'')

ydl_opts = {
    'outtmpl': 'temp/%(title)s.%(ext)s',
    'cookiesfrombrowser': ('firefox',),
    'proxy': os.getenv('PROXY_URL'),
    'socket_timeout': 15,
    'js_runtimes': {'node': {}},
    'remote_components': ['ejs:github'],
}

tasks = get_pending()

if tasks:
    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        for task_id, url in tasks:
            try:
                info = ydl.extract_info(url, download=True)
                filepath = ydl.prepare_filename(info)
                mark_done(task_id, filepath)
            except Exception as e:
                print(f'Ошибка на задаче #{task_id}: {e}')
