"use client"

import React from "react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { MicRecorder } from "./mic-recorder"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type MessageBubbleProps = {
  role: "user" | "assistant" | "system"
  children: React.ReactNode
}

function MessageBubble({ role, children }: MessageBubbleProps) {
  const isUser = role === "user"
  const isAssistant = role === "assistant"
  const isSystem = role === "system"

  return (
    <div
      className={cn("w-full flex", {
        "justify-end": isUser,
        "justify-start": isAssistant || isSystem,
      })}
    >
      <div
        className={cn(
          "max-w-[80%] rounded-lg px-4 py-3 text-sm leading-relaxed",
          isUser && "bg-primary text-primary-foreground",
          isAssistant && "bg-secondary text-secondary-foreground",
          isSystem && "bg-muted text-muted-foreground",
        )}
        role="group"
        aria-label={isAssistant ? "Assistant message" : isUser ? "Your message" : "System"}
      >
        {children}
      </div>
    </div>
  )
}

export function MindMateChat() {
  const [input, setInput] = React.useState("")
  const [ttsEnabled, setTtsEnabled] = React.useState(true)
  const [listening, setListening] = React.useState(false)
  const [energy, setEnergy] = React.useState(0)
  const [lang, setLang] = React.useState<"auto" | "en" | "hi" | "bn" | "ta" | "te" | "es">("auto")

  const speechLangMap: Record<string, string> = {
    en: "en-US",
    hi: "hi-IN",
    bn: "bn-IN",
    ta: "ta-IN",
    te: "te-IN",
    es: "es-ES",
  }
  const uiLang =
    lang === "auto"
      ? typeof navigator !== "undefined"
        ? navigator.language || "en-US"
        : "en-US"
      : speechLangMap[lang] || "en-US"

  const transport = React.useMemo(() => {
    return new DefaultChatTransport({ api: "/api/chat", body: { locale: lang } })
  }, [lang])

  const { messages, sendMessage, status, stop } = useChat({
    transport,
  })

  const dict = React.useMemo(() => {
    return {
      en: {
        title: "MindMate",
        subtitle: "A friendly, private space to talk—anytime. Your words stay yours.",
        empty:
          "Hi, I’m MindMate. I’m here to listen without judgment. What’s on your mind today? You can type, or tap “Speak” to talk to me.",
        input: "Share anything—I'm here to listen.",
        tts: "Voice playback",
        listening: "Listening…",
        tap: "Tap to speak",
        send: "Send",
        stop: "Stop",
        disclaimer:
          "Not a replacement for professional care. If you’re in danger or thinking about self-harm, please contact local emergency services or your university counseling center immediately.",
      },
      hi: {
        title: "MindMate",
        subtitle: "बिना जजमेंट के बात करने की सुरक्षित जगह—कभी भी, कहीं भी। आपकी बातें आपकी ही रहती हैं।",
        empty:
          "नमस्ते, मैं MindMate हूँ। मैं सहानुभूति के साथ सुनने के लिए यहाँ हूँ। क्या चल रहा है आपके मन में? आप टाइप कर सकते हैं या “Speak” दबाकर बोल सकते हैं।",
        input: "जो भी मन में है, साझा करें—मैं सुन रही/रहा हूँ।",
        tts: "वॉइस प्लेबैक",
        listening: "सुन रहा/रही हूँ…",
        tap: "बोलने के लिए टैप करें",
        send: "भेजें",
        stop: "रोकें",
        disclaimer:
          "यह पेशेवर देखभाल का विकल्प नहीं है। यदि आप खतरे में हैं या आत्म-हानि के विचार आ रहे हैं, तो तुरंत स्थानीय आपातकालीन सेवाओं या विश्वविद्यालय काउंसलिंग सेंटर से संपर्क करें।",
      },
      bn: {
        title: "MindMate",
        subtitle: "নিরাপদে কথার জায়গা—যেকোনো সময়। আপনার কথা আপনারই থাকে।",
        empty:
          "হ্যালো, আমি MindMate। আমি বিচার ছাড়াই শুনতে প্রস্তুত। আজ আপনার মনে কী চলছে? লিখতে পারেন, অথবা “Speak” ট্যাপ করে বলতে পারেন।",
        input: "মনে যা আছে বলুন—আমি শুনছি।",
        tts: "ভয়েস প্লেব্যাক",
        listening: "শুনছি…",
        tap: "বলতে ট্যাপ করুন",
        send: "পাঠান",
        stop: "থামান",
        disclaimer:
          "এটি পেশাদার চিকিৎসার বিকল্প নয়। যদি আপনি বিপদে থাকেন বা আত্মহত্যার চিন্তা আসে, দয়া করে স্থানীয় জরুরি পরিষেবা বা বিশ্ববিদ্যালয় কাউন্সেলিং সেন্টারে যোগাযোগ করুন।",
      },
      ta: {
        title: "MindMate",
        subtitle: "தீர்ப்பில்லாமல் பேசக்கூடிய பாதுகாப்பான இடம்—எப்போதும். உங்கள் வார்த்தைகள் உங்களுடையதே.",
        empty:
          "வணக்கம், நான் MindMate. கவலையின்றி கேட்க இங்கே இருக்கிறேன். இன்று உங்கள் மனதில் என்ன இருக்கிறது? நீங்கள் தட்டச்சு செய்யலாம் அல்லது “Speak” அழுத்தி பேசலாம்.",
        input: "மனதில் உள்ளதை பகிருங்கள்—நான் கேட்கிறேன்.",
        tts: "குரல் இயக்கம்",
        listening: "கேட்டு கொண்டிருக்கிறேன்…",
        tap: "பேச தட்டவும்",
        send: "அனுப்பு",
        stop: "நிறுத்து",
        disclaimer:
          "இது தொழில்முறை சிகிச்சைக்கு மாற்றாகாது. நீங்கள் ஆபத்தில் இருந்தால் அல்லது தற்கொலை எண்ணம் இருந்தால், உடனே உள்ளூர் அவசர சேவை அல்லது பல்கலைக்கழக ஆலோசனை மையத்தை தொடர்பு கொள்ளவும்.",
      },
      te: {
        title: "MindMate",
        subtitle: "తీర్పులేమీ లేకుండా మాట్లాడే సురక్షిత స్థలం—ఎప్పుడైనా. మీ మాట్లాడుతున్న వార్తలు.",
        empty: "హలో, నేను MindMate. నేను వినడానికి సిద్ధంగా ఉన్నాను. ఈ రోజు మీ మనసులో ఏముంది? మీరు టైప్ చేయవచ్చు లేదా “Speak” నొక్కి మాట్లాడవచ్చు.",
        input: "మనసులో ఉన్నది పంచుకోండి—నేను వింటున్నాను.",
        tts: "వాయిస్ ప్లేబ్యాక్",
        listening: "వింటున్నాను…",
        tap: "మాట్లాడటానికి నొక్కండి",
        send: "పంపండి",
        stop: "ఆపండి",
        disclaimer:
          "ఇది వృత్తిపరమైన చికిత్సకు ప్రత్యామ్నాయం కాదు. ప్రమాదంలో ఉన్నట్లయితే లేదా ఆత్మహత్య ఆలోచనలు ఉంటే, వెంటనే స్థానిక అత్యవసర సేవలు లేదా విశ్వవిద్యాలయ కౌన్సిలింగ్ కేంద్రాన్ని సంప్రదించండి.",
      },
      es: {
        title: "MindMate",
        subtitle: "Un espacio seguro y privado para hablar—cuando quieras. Tus palabras son tuyas.",
        empty:
          "Hola, soy MindMate. Estoy aquí para escucharte sin juzgar. ¿Qué tienes en mente hoy? Puedes escribir o tocar “Speak” para hablar.",
        input: "Comparte lo que sientas—estoy aquí para escuchar.",
        tts: "Reproducción por voz",
        listening: "Escuchando…",
        tap: "Toca para hablar",
        send: "Enviar",
        stop: "Detener",
        disclaimer:
          "No reemplaza la atención profesional. Si estás en peligro o con ideas de autolesión, contacta a los servicios de emergencia locales o al centro de consejería de tu universidad.",
      },
    }
  }, [])

  const t = (key: keyof (typeof dict)["en"]) => {
    const code = (lang === "auto" ? "en" : lang) as keyof typeof dict
    return (dict[code] && dict[code][key]) || dict.en[key]
  }

  const lastAssistant = messages
    .slice()
    .reverse()
    .find((m) => m.role === "assistant")

  React.useEffect(() => {
    if (!ttsEnabled || !lastAssistant) return
    const text = lastAssistant.parts
      .map((p) => (p.type === "text" ? p.text : ""))
      .join(" ")
      .trim()
    if (!text) return

    const speak = () => {
      window.speechSynthesis.cancel()
      const utter = new SpeechSynthesisUtterance(text)
      utter.rate = 1.0
      utter.pitch = 1.05
      utter.volume = 1.0
      const desiredLang = uiLang
      utter.lang = desiredLang
      const voices = window.speechSynthesis.getVoices()
      const preferred =
        voices.find((v) => v.lang?.toLowerCase() === desiredLang.toLowerCase()) ||
        voices.find((v) => v.lang?.split("-")[0] === desiredLang.split("-")[0]) ||
        voices.find((v) => /India|en-IN|Google\s+English/.test(`${v.name} ${v.lang}`))
      if (preferred) utter.voice = preferred
      window.speechSynthesis.speak(utter)
    }

    if (window.speechSynthesis.getVoices().length === 0) {
      window.speechSynthesis.onvoiceschanged = () => speak()
    } else {
      speak()
    }
  }, [lastAssistant, ttsEnabled, uiLang])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = input.trim()
    if (!trimmed) return
    await sendMessage({ role: "user", content: [{ type: "text", text: trimmed }] })
    setInput("")
  }

  return (
    <div className="mx-auto w-full max-w-3xl">
      <Card className="p-4 md:p-6 bg-card">
        <header className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-xl md:text-2xl font-semibold text-pretty">{t("title")}</h1>
            <p className="text-sm text-muted-foreground">{t("subtitle")}</p>
          </div>

          <div className="flex items-center gap-2">
            <Select value={lang} onValueChange={(v) => setLang(v as any)}>
              <SelectTrigger className="w-[150px]" aria-label="Language">
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="auto">Auto</SelectItem>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="hi">हिन्दी</SelectItem>
                <SelectItem value="bn">বাংলা</SelectItem>
                <SelectItem value="ta">தமிழ்</SelectItem>
                <SelectItem value="te">తెలుగు</SelectItem>
                <SelectItem value="es">Español</SelectItem>
              </SelectContent>
            </Select>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="accent-foreground"
                checked={ttsEnabled}
                onChange={(e) => setTtsEnabled(e.target.checked)}
                aria-label="Toggle voice playback"
              />
              {t("tts")}
            </label>
          </div>
        </header>

        <div className="mt-4 h-[52vh] md:h-[60vh] overflow-y-auto rounded-lg border border-border p-3 bg-background">
          {messages.length === 0 ? (
            <div className="text-sm text-muted-foreground">{t("empty")}</div>
          ) : (
            <div className="flex flex-col gap-3">
              {messages.map((m) => (
                <MessageBubble key={m.id} role={m.role}>
                  {m.parts.map((p, idx) => (p.type === "text" ? <p key={idx}>{p.text}</p> : null))}
                </MessageBubble>
              ))}
              {status === "in_progress" && <div className="text-xs text-muted-foreground">MindMate is responding…</div>}
            </div>
          )}
        </div>

        <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <MicRecorder
              className="shrink-0"
              onTranscript={(t) => setInput(t)}
              onListeningChange={setListening}
              onEnergyLevel={setEnergy}
              autoStopSilenceMs={2500}
              lang={uiLang}
            />
            <div className="h-2 w-24 rounded-full bg-muted overflow-hidden" aria-hidden="true" title="Voice energy">
              <div className="h-full bg-primary" style={{ width: `${Math.round(energy * 100)}%` }} />
            </div>
            <span className="text-xs text-muted-foreground">{listening ? t("listening") : t("tap")}</span>
          </div>

          <div className="flex items-center gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("input")}
              aria-label="Message input"
            />
            <Button type="submit" disabled={status === "in_progress" || input.trim().length === 0}>
              {t("send")}
            </Button>
            {status === "in_progress" && (
              <Button type="button" variant="secondary" onClick={() => stop()}>
                {t("stop")}
              </Button>
            )}
          </div>

          <p className="text-[11px] text-muted-foreground leading-relaxed">{t("disclaimer")}</p>
        </form>
      </Card>
    </div>
  )
}
