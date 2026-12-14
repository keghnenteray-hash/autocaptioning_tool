from faster_whisper import WhisperModel

model = WhisperModel('small', device='cpu', compute_type='int8')

def transcribe_to_srt(file_path):
    segments, info = model.transcribe(
        file_path,
        word_timestamps=True
    )
    
    srt_content = []
    
    highest_index = 0
    
    for index, segment in enumerate(segments, start=1):
    
        words = segment.words
        
        if not words:
            continue
        
        for i in range(0, len(words), 5):
            chunk = words[i:i + 5]
            
            highest_index += 1
            
            start = format_timestamp(chunk[0].start)
            end = format_timestamp(chunk[-1].end)
            text = " ".join(
                w.word.strip() for w in chunk
            )
        
            srt_content.append (
                f"{highest_index}\n"
                f"{start} --> {end}\n"
                f"{text}\n\n"
            )
        
    return "\n".join(srt_content)
        
            
def format_timestamp(second: float) -> str:
    
    total_ms = round(second * 1000)
    
    hrs, remainder = divmod(total_ms, 3600000)
    mins, remainder = divmod(remainder, 60000)
    secs, msec = divmod(remainder, 1000)

    return (
        f"{hrs:02}:"
        f"{mins:02}:"
        f"{secs:02},"
        f"{msec:03}"
    )