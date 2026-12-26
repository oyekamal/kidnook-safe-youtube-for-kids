"""Speaks every line in src/games/voiceLines.ts with Kokoro-82M (Apache-2.0), voice af_heart, and lets Whisper hear each
clip back: a line that is heard wrong is spoken again at another speed or with other punctuation, and the best take stays.
Usage: python3 make_voice.py lines.json out_dir WHISPER_MODEL     (pip install kokoro soundfile librosa transformers num2words)
Writes wav; then for each: ffmpeg -i k.wav -ac 1 -b:a 40k -map_metadata -1 k.mp3
lines.json is {key: text}: the VOICE_LINES object.
"""
import json, re, sys
from pathlib import Path
import librosa, numpy as np, soundfile as sf, torch
from kokoro import KPipeline
from num2words import num2words
from transformers import pipeline

lines, out = json.load(open(sys.argv[1])), Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
tts = KPipeline(lang_code='a', repo_id='hexgrad/Kokoro-82M')
gpu = torch.cuda.is_available()
asr = pipeline('automatic-speech-recognition', model=sys.argv[3], device=0 if gpu else -1, dtype=torch.float16 if gpu else torch.float32)

def norm(s):
    s = re.sub(r'\d+', lambda m: num2words(int(m[0])), s.lower().replace('color', 'colour').replace('’', "'"))
    return re.sub(r'[^a-z ]', '', s.replace('-', ' ')).strip()

def speak(text, speed):
    a = np.concatenate([r.audio.cpu().numpy() for r in tts(text, voice='af_heart', speed=speed)])
    loud = np.flatnonzero(np.abs(a) > 0.01)
    a = a[max(0, loud[0] - 1200): loud[-1] + 2400]
    a = a * (0.08 / np.sqrt(np.mean(a[np.abs(a) > 0.01] ** 2)))
    return np.clip(np.concatenate([a, np.zeros(1200)]), -0.95, 0.95)

def hear(clips):
    w = [{'raw': np.concatenate([np.zeros(8000), librosa.resample(a, orig_sr=24000, target_sr=16000), np.zeros(16000)]).astype(np.float32), 'sampling_rate': 16000} for a in clips]
    return [r['text'].strip() for r in asr(w, batch_size=16, generate_kwargs={'language': 'en', 'task': 'transcribe'})]

todo = dict(lines)
for end, speed in [('.', 0.9), ('.', 0.8), ('!', 0.9), (',', 0.85), ('', 1.0), ('...', 0.75)]:
    if not todo: break
    clips = {k: speak(t if t[-1] in '.!?' and end == '.' else t.rstrip('.') + ('' if t[-1] in '!?' else end), speed) for k, t in todo.items()}
    heard = dict(zip(clips, hear(list(clips.values()))))
    for k in list(todo):
        good = norm(heard[k]) == norm(lines[k])
        if good or not (out / f'{k}.wav').exists(): sf.write(out / f'{k}.wav', clips[k], 24000)
        if good: del todo[k]
    print(end, speed, 'still wrong:', len(todo), {k: heard[k] for k in todo}, flush=True)
