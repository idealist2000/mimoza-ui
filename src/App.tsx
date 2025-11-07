import { useState, useRef, useEffect } from 'react';
import './App.css';

interface RecordingSource {
  id: string;
  name: string;
  thumbnail: string;
}

function App() {
  const [sources, setSources] = useState<RecordingSource[]>([]);
  const [selectedSource, setSelectedSource] = useState<RecordingSource | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordedChunks, setRecordedChunks] = useState<Blob[]>([]);
  const [recordingTime, setRecordingTime] = useState(0);
  const [hasRecording, setHasRecording] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    loadSources();
  }, []);

  useEffect(() => {
    if (isRecording && !isPaused) {
      timerRef.current = window.setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isRecording, isPaused]);

  const loadSources = async () => {
    try {
      const inputSources = await window.electronAPI.getSources();
      const formattedSources: RecordingSource[] = inputSources.map(source => ({
        id: source.id,
        name: source.name,
        thumbnail: source.thumbnail.toDataURL()
      }));
      setSources(formattedSources);
    } catch (error) {
      console.error('Kaynaklar yüklenirken hata:', error);
    }
  };

  const selectSource = async (source: RecordingSource) => {
    setSelectedSource(source);

    try {
      const constraints: any = {
        audio: {
          mandatory: {
            chromeMediaSource: 'desktop'
          }
        },
        video: {
          mandatory: {
            chromeMediaSource: 'desktop',
            chromeMediaSourceId: source.id
          }
        }
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (error) {
      console.error('Kaynak seçilirken hata:', error);
      alert('Ekran kaydı izni alınamadı!');
    }
  };

  const startRecording = () => {
    if (!streamRef.current) return;

    const options = { mimeType: 'video/webm; codecs=vp9' };
    const mediaRecorder = new MediaRecorder(streamRef.current, options);

    mediaRecorderRef.current = mediaRecorder;
    const chunks: Blob[] = [];

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) {
        chunks.push(e.data);
      }
    };

    mediaRecorder.onstop = () => {
      setRecordedChunks(chunks);
      setHasRecording(true);
    };

    mediaRecorder.start();
    setIsRecording(true);
    setRecordingTime(0);
  };

  const pauseRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      if (isPaused) {
        mediaRecorderRef.current.resume();
        setIsPaused(false);
      } else {
        mediaRecorderRef.current.pause();
        setIsPaused(true);
      }
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);

      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    }
  };

  const saveRecording = async () => {
    if (recordedChunks.length === 0) return;

    const blob = new Blob(recordedChunks, { type: 'video/webm' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mimoza-video-${Date.now()}.webm`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const playRecording = () => {
    if (recordedChunks.length === 0 || !videoRef.current) return;

    const blob = new Blob(recordedChunks, { type: 'video/webm' });
    const url = URL.createObjectURL(blob);

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }

    videoRef.current.srcObject = null;
    videoRef.current.src = url;
    videoRef.current.play();
  };

  const resetRecording = () => {
    setRecordedChunks([]);
    setHasRecording(false);
    setRecordingTime(0);
    if (videoRef.current) {
      videoRef.current.src = '';
      videoRef.current.srcObject = null;
    }
    setSelectedSource(null);
  };

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🎬 Mimoza - Video Ders Hazırlama</h1>
        <p>Ekran kaydı yapın ve video derslerinizi hazırlayın</p>
      </header>

      <div className="container">
        {!selectedSource ? (
          <div className="source-selection">
            <h2>Kayıt Kaynağı Seçin</h2>
            <button onClick={loadSources} className="btn btn-secondary">
              🔄 Kaynakları Yenile
            </button>
            <div className="sources-grid">
              {sources.map(source => (
                <div
                  key={source.id}
                  className="source-card"
                  onClick={() => selectSource(source)}
                >
                  <img src={source.thumbnail} alt={source.name} />
                  <p>{source.name}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="recording-area">
            <div className="video-container">
              <video ref={videoRef} autoPlay muted className="video-preview" />
              {isRecording && (
                <div className={`recording-indicator ${isPaused ? 'paused' : ''}`}>
                  <span className="rec-dot"></span>
                  {isPaused ? 'DURAKLADI' : 'KAYIT EDİLİYOR'}
                  <span className="time">{formatTime(recordingTime)}</span>
                </div>
              )}
            </div>

            <div className="controls">
              {!isRecording && !hasRecording && (
                <>
                  <button onClick={startRecording} className="btn btn-primary btn-large">
                    ⏺ Kaydı Başlat
                  </button>
                  <button onClick={() => setSelectedSource(null)} className="btn btn-secondary">
                    ← Geri Dön
                  </button>
                </>
              )}

              {isRecording && (
                <>
                  <button onClick={pauseRecording} className="btn btn-warning">
                    {isPaused ? '▶ Devam Et' : '⏸ Duraklat'}
                  </button>
                  <button onClick={stopRecording} className="btn btn-danger">
                    ⏹ Durdur
                  </button>
                </>
              )}

              {hasRecording && !isRecording && (
                <>
                  <button onClick={playRecording} className="btn btn-primary">
                    ▶ Oynat
                  </button>
                  <button onClick={saveRecording} className="btn btn-success">
                    💾 Kaydet
                  </button>
                  <button onClick={resetRecording} className="btn btn-secondary">
                    🔄 Yeni Kayıt
                  </button>
                </>
              )}
            </div>

            <div className="info-panel">
              <h3>📋 Seçili Kaynak</h3>
              <p>{selectedSource.name}</p>
              {hasRecording && (
                <div className="recording-info">
                  <p>✅ Kayıt tamamlandı</p>
                  <p>Süre: {formatTime(recordingTime)}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
