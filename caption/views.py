import os
import tempfile

from django.shortcuts import render
from django.http import HttpResponse
from django.views.decorators.http import require_POST

from .forms import TranscriptionForm
from .service import transcribe_to_srt



def index(request):
    form = TranscriptionForm()
    return render(request, "index.html", {"form": form})


@require_POST
def transcribe_file(request):

    form = TranscriptionForm(
        request.POST,
        request.FILES
    )
    
    if not form.is_valid():
        return HttpResponse("Invalid file.", status=400)
    
    uploaded_file = form.cleaned_data["media_file"]
    
    file_path = None
    
    try:
        suffix = os.path.splitext(uploaded_file.name)[1]

        with tempfile.NamedTemporaryFile(
            suffix=suffix,
            delete=False
        ) as temp_file:

            file_path = temp_file.name

            for chunk in uploaded_file.chunks():
                temp_file.write(chunk)

        srt_content = transcribe_to_srt(file_path)

        response = HttpResponse(
            srt_content,
            content_type="application/x-subrip"
        )

        response["Content-Disposition"] = (
            'attachment; filename="transcription.srt"'
        )

        return response

    except Exception:
        return HttpResponse(
            "Transcription failed. Please try again.",
            status=500
        )

    finally:
        if file_path and os.path.exists(file_path):
            os.remove(file_path)