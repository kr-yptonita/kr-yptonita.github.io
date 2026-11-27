/**
 * Adaptive editorial SVG specimen plates for non-raster projects.
 * All colors inherit CSS custom properties (--ink-primary, --accent, --accent-ink, --bg-elevated).
 */

export function renderSvgPlate(plateId, lang = "es") {
  const isEs = lang === "es";

  switch (plateId) {
    case "mpms-neural-net":
      return `
        <svg viewBox="0 0 640 380" width="100%" role="img" aria-label="${isEs ? "Diagrama genérico de red neuronal multicapa" : "Generic multilayer neural network diagram"}">
          <rect x="8" y="8" width="624" height="364" rx="4" fill="var(--bg-elevated)" stroke="var(--rule-strong)" stroke-width="1.2"/>
          <text x="28" y="36" font-family="IBM Plex Mono, monospace" font-size="11" fill="var(--accent)" font-weight="600">PYTORCH (ROCm / CUDA) · ${isEs ? "ARQUITECTURA NEURONAL MULTICAPA" : "MULTILAYER NEURAL ARCHITECTURE"}</text>
          <line x1="28" y1="48" x2="612" y2="48" stroke="var(--rule)" stroke-width="1"/>

          <!-- Synaptic connections: Input (4) -> Hidden 1 (5) -->
          <g stroke="var(--rule-strong)" stroke-width="1.15" opacity="0.82">
            <line x1="118" y1="96" x2="258" y2="82"/><line x1="118" y1="96" x2="258" y2="132"/><line x1="118" y1="96" x2="258" y2="182"/><line x1="118" y1="96" x2="258" y2="232"/><line x1="118" y1="96" x2="258" y2="282"/>
            <line x1="118" y1="154" x2="258" y2="82"/><line x1="118" y1="154" x2="258" y2="132"/><line x1="118" y1="154" x2="258" y2="182"/><line x1="118" y1="154" x2="258" y2="232"/><line x1="118" y1="154" x2="258" y2="282"/>
            <line x1="118" y1="212" x2="258" y2="82"/><line x1="118" y1="212" x2="258" y2="132"/><line x1="118" y1="212" x2="258" y2="182"/><line x1="118" y1="212" x2="258" y2="232"/><line x1="118" y1="212" x2="258" y2="282"/>
            <line x1="118" y1="270" x2="258" y2="82"/><line x1="118" y1="270" x2="258" y2="132"/><line x1="118" y1="270" x2="258" y2="182"/><line x1="118" y1="270" x2="258" y2="232"/><line x1="118" y1="270" x2="258" y2="282"/>
          </g>

          <!-- Synaptic connections: Hidden 1 (5) -> Hidden 2 (4) -->
          <g stroke="var(--accent-mid)" stroke-width="1.15" opacity="0.45">
            <line x1="258" y1="82" x2="394" y2="96"/><line x1="258" y1="82" x2="394" y2="154"/><line x1="258" y1="82" x2="394" y2="212"/><line x1="258" y1="82" x2="394" y2="270"/>
            <line x1="258" y1="132" x2="394" y2="96"/><line x1="258" y1="132" x2="394" y2="154"/><line x1="258" y1="132" x2="394" y2="212"/><line x1="258" y1="132" x2="394" y2="270"/>
            <line x1="258" y1="182" x2="394" y2="96"/><line x1="258" y1="182" x2="394" y2="154"/><line x1="258" y1="182" x2="394" y2="212"/><line x1="258" y1="182" x2="394" y2="270"/>
            <line x1="258" y1="232" x2="394" y2="96"/><line x1="258" y1="232" x2="394" y2="154"/><line x1="258" y1="232" x2="394" y2="212"/><line x1="258" y1="232" x2="394" y2="270"/>
            <line x1="258" y1="282" x2="394" y2="96"/><line x1="258" y1="282" x2="394" y2="154"/><line x1="258" y1="282" x2="394" y2="212"/><line x1="258" y1="282" x2="394" y2="270"/>
          </g>

          <!-- Synaptic connections: Hidden 2 (4) -> Output (3) -->
          <g stroke="var(--accent-ink)" stroke-width="1.25" opacity="0.5">
            <line x1="394" y1="96" x2="524" y2="122"/><line x1="394" y1="96" x2="524" y2="182"/><line x1="394" y1="96" x2="524" y2="242"/>
            <line x1="394" y1="154" x2="524" y2="122"/><line x1="394" y1="154" x2="524" y2="182"/><line x1="394" y1="154" x2="524" y2="242"/>
            <line x1="394" y1="212" x2="524" y2="122"/><line x1="394" y1="212" x2="524" y2="182"/><line x1="394" y1="212" x2="524" y2="242"/>
            <line x1="394" y1="270" x2="524" y2="122"/><line x1="394" y1="270" x2="524" y2="182"/><line x1="394" y1="270" x2="524" y2="242"/>
          </g>

          <!-- Highlighted forward path -->
          <path d="M 118 154 L 258 182 L 394 154 L 524 182" fill="none" stroke="var(--accent)" stroke-width="2.2"/>

          <!-- Layer 1: Input Nodes -->
          <g fill="var(--bg-paper)" stroke="var(--accent-ink)" stroke-width="2">
            <circle cx="118" cy="96" r="14"/><circle cx="118" cy="154" r="14"/><circle cx="118" cy="212" r="14"/><circle cx="118" cy="270" r="14"/>
          </g>
          <g font-family="IBM Plex Mono, monospace" font-size="10" text-anchor="middle" fill="var(--ink-primary)">
            <text x="118" y="100">x₁</text><text x="118" y="158">x₂</text><text x="118" y="216">x₃</text><text x="118" y="274">xₙ</text>
          </g>

          <!-- Layer 2: Hidden Layer 1 -->
          <g fill="var(--bg-surface)" stroke="var(--accent-mid)" stroke-width="2">
            <circle cx="258" cy="82" r="14"/><circle cx="258" cy="132" r="14"/><circle cx="258" cy="182" r="14"/><circle cx="258" cy="232" r="14"/><circle cx="258" cy="282" r="14"/>
          </g>
          <g font-family="IBM Plex Mono, monospace" font-size="9.5" text-anchor="middle" fill="var(--ink-secondary)">
            <text x="258" y="86">h₁</text><text x="258" y="136">h₂</text><text x="258" y="186">h₃</text><text x="258" y="236">h₄</text><text x="258" y="286">h₅</text>
          </g>

          <!-- Layer 3: Hidden Layer 2 -->
          <g fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1.8">
            <circle cx="394" cy="96" r="14"/><circle cx="394" cy="154" r="14"/><circle cx="394" cy="212" r="14"/><circle cx="394" cy="270" r="14"/>
          </g>
          <g font-family="IBM Plex Mono, monospace" font-size="9.5" text-anchor="middle" fill="var(--ink-secondary)">
            <text x="394" y="100">z₁</text><text x="394" y="158">z₂</text><text x="394" y="216">z₃</text><text x="394" y="274">zₖ</text>
          </g>

          <!-- Layer 4: Output Nodes -->
          <g fill="var(--bg-paper)" stroke="var(--accent)" stroke-width="2.2">
            <circle cx="524" cy="122" r="15"/><circle cx="524" cy="182" r="15"/><circle cx="524" cy="242" r="15"/>
          </g>
          <g font-family="IBM Plex Mono, monospace" font-size="10" text-anchor="middle" fill="var(--accent)" font-weight="600">
            <text x="524" y="126">ŷ₁</text><text x="524" y="186">ŷ₂</text><text x="524" y="246">ŷₘ</text>
          </g>

          <!-- Layer labels & Footer strip -->
          <g font-family="IBM Plex Mono, monospace" font-size="9.5" text-anchor="middle" fill="var(--ink-muted)">
            <text x="118" y="314">${isEs ? "ENTRADA x ∈ ℝⁿ" : "INPUT x ∈ ℝⁿ"}</text>
            <text x="258" y="314">${isEs ? "CAPA OCULTA 1" : "HIDDEN LAYER 1"}</text>
            <text x="394" y="314">${isEs ? "CAPA OCULTA 2" : "HIDDEN LAYER 2"}</text>
            <text x="524" y="314">${isEs ? "SALIDA ŷ" : "OUTPUT ŷ"}</text>
          </g>

          <rect x="28" y="328" width="584" height="30" rx="2" fill="var(--bg-surface)" stroke="var(--rule)"/>
          <text x="320" y="347" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="var(--ink-secondary)">σ(W · x + b) · MLP &amp; Teacher-Student DSP · FastAPI + PyTorch Pipeline</text>
        </svg>
      `;

    case "transcript-pipeline":
      return `
        <svg viewBox="0 0 640 360" width="100%" role="img" aria-label="${isEs ? "Diagrama genérico de pipeline de traducción y voz en tiempo real" : "Generic real-time speech translation and voice pipeline diagram"}">
          <rect x="8" y="8" width="624" height="344" rx="4" fill="var(--bg-elevated)" stroke="var(--rule-strong)" stroke-width="1.2"/>
          <text x="28" y="36" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="var(--accent-ink)" font-weight="600">${isEs ? "PIPELINE BIDIRECCIONAL EN STREAMING · GPU LOCAL (ROCm) · DOCKER" : "BIDIRECTIONAL STREAMING PIPELINE · LOCAL GPU (ROCm) · DOCKER"}</text>
          <line x1="28" y1="48" x2="612" y2="48" stroke="var(--rule)" stroke-width="1"/>

          <!-- Stage 1 -->
          <rect x="28" y="72" width="128" height="92" rx="3" fill="var(--bg-surface)" stroke="var(--ink-primary)"/>
          <text x="40" y="94" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="var(--accent-ink)">01 // ${isEs ? "ESCUCHAR" : "LISTEN"}</text>
          <text x="40" y="116" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600" fill="var(--ink-primary)">${isEs ? "Audio + VAD" : "Audio + VAD"}</text>
          <text x="40" y="135" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-secondary)">PipeWire / WASAPI</text>
          <text x="40" y="150" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-muted)">Silero VAD (16 kHz)</text>

          <line x1="156" y1="118" x2="178" y2="118" stroke="var(--ink-primary)" stroke-width="1.4"/>

          <!-- Stage 2 -->
          <rect x="178" y="72" width="128" height="92" rx="3" fill="var(--bg-surface)" stroke="var(--accent-mid)"/>
          <text x="190" y="94" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="var(--accent-mid)">02 // ${isEs ? "ENTENDER" : "ASR"}</text>
          <text x="190" y="116" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600" fill="var(--ink-primary)">Streaming ASR</text>
          <text x="190" y="135" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-secondary)">faster-whisper</text>
          <text x="190" y="150" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-muted)">LocalAgreement-2</text>

          <line x1="306" y1="118" x2="328" y2="118" stroke="var(--ink-primary)" stroke-width="1.4"/>

          <!-- Stage 3 -->
          <rect x="328" y="72" width="132" height="92" rx="3" fill="var(--bg-surface)" stroke="var(--accent)"/>
          <text x="340" y="94" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="var(--accent)">03 // ${isEs ? "TRADUCIR" : "TRANSLATE"}</text>
          <text x="340" y="116" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600" fill="var(--ink-primary)">Local LLM (SSE)</text>
          <text x="340" y="135" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-secondary)">Llama-3 / Ollama</text>
          <text x="340" y="150" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-muted)">${isEs ? "Corte por cláusulas" : "Clause chunking"}</text>

          <line x1="460" y1="118" x2="482" y2="118" stroke="var(--accent)" stroke-width="1.4"/>

          <!-- Stage 4 -->
          <rect x="482" y="72" width="130" height="92" rx="3" fill="var(--bg-paper)" stroke="var(--accent)" stroke-width="1.4"/>
          <text x="494" y="94" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="var(--accent)">04 // ${isEs ? "HABLAR" : "SPEAK"}</text>
          <text x="494" y="116" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600" fill="var(--ink-primary)">${isEs ? "Voz + Síntesis" : "Voice + TTS"}</text>
          <text x="494" y="135" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-secondary)">OpenVoice + MeloTTS</text>
          <text x="494" y="150" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-muted)">${isEs ? "Micrófono virtual" : "Virtual mic output"}</text>

          <!-- Downward connectors to UI / Routing bus -->
          <line x1="242" y1="164" x2="242" y2="208" stroke="var(--accent-mid)" stroke-width="1.2" stroke-dasharray="3 3"/>
          <line x1="394" y1="164" x2="394" y2="208" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="3 3"/>
          <line x1="547" y1="164" x2="547" y2="208" stroke="var(--accent-ink)" stroke-width="1.2"/>

          <!-- Lower Output Interfaces -->
          <rect x="28" y="208" width="278" height="84" rx="3" fill="var(--bg-paper)" stroke="var(--rule-strong)"/>
          <text x="44" y="232" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="var(--accent-ink)">FASTAPI + WEBSOCKETS (REAL-TIME BUS)</text>
          <text x="44" y="253" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="var(--ink-secondary)">• ${isEs ? "Overlay nativo transparente (PyQt6)" : "Native transparent overlay (PyQt6)"}</text>
          <text x="44" y="273" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="var(--ink-secondary)">• ${isEs ? "Panel web de control y vista OBS / PiP" : "Web control dashboard &amp; OBS / PiP view"}</text>

          <rect x="328" y="208" width="284" height="84" rx="3" fill="var(--bg-surface)" stroke="var(--rule-strong)"/>
          <text x="344" y="232" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="var(--accent)">${isEs ? "ENRUTAMIENTO BIDIRECCIONAL" : "BIDIRECTIONAL AUDIO ROUTING"}</text>
          <text x="344" y="253" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="var(--ink-secondary)">• ${isEs ? "Audio entrante → Subtítulos + Audífonos" : "Inbound call → Subtitles + Headphones"}</text>
          <text x="344" y="273" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="var(--ink-secondary)">• ${isEs ? "Micrófono físico → Voz traducida → App" : "Physical mic → Translated voice → Call app"}</text>

          <rect x="28" y="308" width="584" height="28" rx="2" fill="var(--bg-surface)" stroke="var(--rule)"/>
          <text x="320" y="326" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="var(--ink-muted)">0 – 450 ms End-to-End Budget · Privacy-First Local Execution · Docker Compose</text>
        </svg>
      `;

    case "bibliographic-consolidator":
      return `
        <svg viewBox="0 0 640 300" width="100%" role="img" aria-label="${isEs ? "Diagrama de arquitectura del consolidador de consultas bibliográficas" : "Bibliographic query consolidator architecture diagram"}">
          <rect x="8" y="8" width="624" height="284" rx="4" fill="var(--bg-elevated)" stroke="var(--rule-strong)" stroke-width="1.2"/>
          <text x="26" y="34" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="var(--accent-ink)">PYTHON CLI · ${isEs ? "CONSOLIDADOR MULTI-API DE LITERATURA CIENTÍFICA" : "MULTI-API SCIENTIFIC LITERATURE CONSOLIDATOR"}</text>
          <line x1="26" y1="45" x2="614" y2="45" stroke="var(--rule)"/>

          <!-- Left column: 4 data sources -->
          <rect x="26" y="62" width="166" height="44" rx="3" fill="var(--bg-surface)" stroke="var(--accent-ink)"/>
          <text x="38" y="81" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="var(--accent-ink)">OpenAlex REST API</text>
          <text x="38" y="97" font-family="IBM Plex Mono, monospace" font-size="8.8" fill="var(--ink-muted)">inverted index → abstract</text>

          <rect x="26" y="114" width="166" height="44" rx="3" fill="var(--bg-surface)" stroke="var(--ink-primary)"/>
          <text x="38" y="133" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="var(--ink-primary)">PubMed E-utilities</text>
          <text x="38" y="149" font-family="IBM Plex Mono, monospace" font-size="8.8" fill="var(--ink-muted)">esearch + efetch XML</text>

          <rect x="26" y="166" width="166" height="44" rx="3" fill="var(--bg-surface)" stroke="var(--accent-mid)"/>
          <text x="38" y="185" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="var(--accent-mid)">Scopus &amp; WoS APIs</text>
          <text x="38" y="201" font-family="IBM Plex Mono, monospace" font-size="8.8" fill="var(--ink-muted)">X-ELS-APIKey / woslite</text>

          <rect x="26" y="218" width="166" height="44" rx="3" fill="var(--bg-surface)" stroke="var(--rule-strong)"/>
          <text x="38" y="237" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="var(--ink-secondary)">BVS (.ris)</text>
          <text x="38" y="253" font-family="IBM Plex Mono, monospace" font-size="8.8" fill="var(--ink-muted)">${isEs ? "ingesta local opcional" : "optional local ingest"}</text>

          <!-- Connector lines to Normalizer -->
          <g stroke="var(--rule-strong)" stroke-width="1.3">
            <line x1="192" y1="84" x2="236" y2="146"/>
            <line x1="192" y1="136" x2="236" y2="156"/>
            <line x1="192" y1="188" x2="236" y2="168"/>
            <line x1="192" y1="240" x2="236" y2="180"/>
          </g>

          <!-- Center: Normalization Engine -->
          <rect x="236" y="88" width="184" height="148" rx="3" fill="var(--bg-paper)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="250" y="114" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="var(--accent)">universal_search.py</text>
          <text x="250" y="136" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600" fill="var(--ink-primary)">${isEs ? "Motor &amp; Normalización" : "Engine &amp; Normalization"}</text>
          <text x="250" y="158" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-secondary)">• query.txt (Boolean)</text>
          <text x="250" y="176" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-secondary)">• format_ris_entry()</text>
          <text x="250" y="194" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-muted)">TI · AU · PY · JO</text>
          <text x="250" y="210" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-muted)">DO · AB · DB · ER</text>

          <line x1="420" y1="162" x2="452" y2="162" stroke="var(--accent)" stroke-width="1.6"/>

          <!-- Right: Unified Output -->
          <rect x="452" y="88" width="162" height="68" rx="3" fill="var(--bg-surface)" stroke="var(--ink-primary)"/>
          <text x="466" y="113" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="var(--ink-primary)">resultados_totales.ris</text>
          <text x="466" y="133" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" fill="var(--ink-secondary)">${isEs ? "Corpus RIS unificado" : "Unified RIS corpus"}</text>

          <line x1="533" y1="156" x2="533" y2="176" stroke="var(--accent-ink)" stroke-width="1.4"/>

          <rect x="452" y="176" width="162" height="60" rx="3" fill="var(--bg-surface)" stroke="var(--accent-ink)"/>
          <text x="466" y="200" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="var(--accent-ink)">VOSviewer + LaTeX</text>
          <text x="466" y="219" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" fill="var(--ink-secondary)">${isEs ? "Clústeres y reporte" : "Clusters &amp; report"}</text>

          <text x="26" y="280" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-muted)">query_openalex.py · fetch_openalex_ris.py · query_pubmed.py · universal_search.py</text>
        </svg>
      `;

    case "rincon-didactico":
      return `
        <svg viewBox="0 0 640 380" width="100%" role="img" aria-label="${isEs ? "Arquitectura de Rincón Didáctico en Rust" : "Rincón Didáctico Rust architecture"}">
          <rect x="8" y="8" width="624" height="364" rx="4" fill="var(--bg-elevated)" stroke="var(--rule-strong)" stroke-width="1.2"/>
          <text x="28" y="36" font-family="IBM Plex Mono, monospace" font-size="11" fill="var(--accent)" font-weight="600">RUST 2021 · STDLIB ONLY · [dependencies] = ∅</text>
          <line x1="28" y1="48" x2="612" y2="48" stroke="var(--rule)" stroke-width="1"/>

          <!-- Left: A4 Didactic Sheet Preview -->
          <rect x="28" y="68" width="248" height="278" rx="3" fill="var(--bg-paper)" stroke="var(--ink-primary)" stroke-width="1.4"/>
          <text x="44" y="90" font-family="Fraunces, Georgia, serif" font-size="14" font-weight="600" fill="var(--ink-primary)">Rincón Didáctico · A4</text>
          <line x1="44" y1="98" x2="260" y2="98" stroke="var(--rule-strong)" stroke-width="1"/>

          <!-- 3x2 card grid -->
          <rect x="44" y="110" width="66" height="54" rx="2" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1"/>
          <rect x="119" y="110" width="66" height="54" rx="2" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1"/>
          <rect x="194" y="110" width="66" height="54" rx="2" fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="1.4"/>
          <rect x="44" y="172" width="66" height="54" rx="2" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1"/>
          <rect x="119" y="172" width="66" height="54" rx="2" fill="var(--bg-surface)" stroke="var(--accent-ink)" stroke-width="1.4"/>
          <rect x="194" y="172" width="66" height="54" rx="2" fill="var(--bg-surface)" stroke="var(--ink-primary)" stroke-width="1"/>
          <text x="77" y="141" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="var(--ink-primary)">3 × 2</text>
          <text x="227" y="141" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--accent)">RNG</text>
          <text x="152" y="203" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--accent-ink)">GALERA</text>

          <!-- Math / Wordcloud footer inside preview -->
          <rect x="44" y="242" width="216" height="86" rx="2" fill="var(--bg-elevated)" stroke="var(--rule-strong)" stroke-dasharray="4 3"/>
          <text x="56" y="266" font-family="IBM Plex Mono, monospace" font-size="12" fill="var(--ink-primary)">  348 × 27 = _____</text>
          <text x="56" y="288" font-family="IBM Plex Mono, monospace" font-size="12" fill="var(--accent-ink)">  18 ⟌ 4536   (res: 0)</text>
          <text x="56" y="312" font-family="IBM Plex Mono, monospace" font-size="10" fill="var(--ink-muted)">  + ${isEs ? "Hoja de respuestas / Nube sin solape" : "Answer key / Non-overlap wordcloud"}</text>

          <!-- Right: Rust Modular Pipeline -->
          <rect x="306" y="68" width="306" height="62" rx="3" fill="var(--bg-surface)" stroke="var(--rule-strong)"/>
          <text x="322" y="92" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="var(--accent)">01 // CORE GENERATORS</text>
          <text x="322" y="114" font-family="IBM Plex Mono, monospace" font-size="11" fill="var(--ink-secondary)">lexicon.rs · cards.rs · math_gen.rs</text>

          <line x1="459" y1="130" x2="459" y2="152" stroke="var(--ink-primary)" stroke-width="1.2"/>

          <rect x="306" y="152" width="306" height="62" rx="3" fill="var(--bg-surface)" stroke="var(--accent-mid)"/>
          <text x="322" y="176" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="var(--accent-mid)">02 // LAYOUT &amp; WORDCLOUD</text>
          <text x="322" y="198" font-family="IBM Plex Mono, monospace" font-size="11" fill="var(--ink-secondary)">wordcloud.rs · math_layout.rs · seed u64</text>

          <line x1="459" y1="214" x2="459" y2="236" stroke="var(--ink-primary)" stroke-width="1.2"/>

          <rect x="306" y="236" width="306" height="110" rx="3" fill="var(--bg-paper)" stroke="var(--ink-primary)" stroke-width="1.4"/>
          <text x="322" y="262" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="var(--ink-primary)">03 // OUTPUT ENGINES</text>
          <text x="322" y="286" font-family="IBM Plex Mono, monospace" font-size="11" fill="var(--ink-secondary)">• pdf.rs &amp; math_pdf.rs (A4 / Letter)</text>
          <text x="322" y="308" font-family="IBM Plex Mono, monospace" font-size="11" fill="var(--ink-secondary)">• server.rs (--web HTTP + web/)</text>
          <text x="322" y="330" font-family="IBM Plex Mono, monospace" font-size="10" fill="var(--accent)">cargo test ✓ · cargo build --release</text>
        </svg>
      `;

    case "metodologia-cuestionarios":
      return `
        <svg viewBox="0 0 640 340" width="100%" role="img" aria-label="${isEs ? "Metodología adaptativa de cuestionarios perceptuales" : "Adaptive perceptual questionnaire methodology"}">
          <rect x="8" y="8" width="624" height="324" rx="4" fill="var(--bg-elevated)" stroke="var(--rule-strong)" stroke-width="1.2"/>
          <text x="26" y="34" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="var(--accent)" font-weight="600">${isEs ? "METODOLOGÍA ADAPTATIVA A CIEGAS · SUDDEN DEATH (P1–P9)" : "BLIND ADAPTIVE METHODOLOGY · SUDDEN DEATH (P1–P9)"}</text>
          <line x1="26" y1="45" x2="614" y2="45" stroke="var(--rule)"/>

          <!-- Musical staff lines background on top right -->
          <g stroke="var(--rule-strong)" stroke-width="1">
            <line x1="355" y1="74" x2="604" y2="74"/><line x1="355" y1="84" x2="604" y2="84"/>
            <line x1="355" y1="94" x2="604" y2="94"/><line x1="355" y1="104" x2="604" y2="104"/>
            <line x1="355" y1="114" x2="604" y2="114"/>
          </g>
          <circle cx="410" cy="94" r="5.5" fill="var(--accent)"/>
          <line x1="415.5" y1="94" x2="415.5" y2="66" stroke="var(--accent)" stroke-width="1.6"/>
          <circle cx="465" cy="84" r="5.5" fill="var(--accent-mid)"/>
          <line x1="470.5" y1="84" x2="470.5" y2="114" stroke="var(--accent-mid)" stroke-width="1.6"/>
          <circle cx="520" cy="104" r="5.5" fill="var(--accent-ink)"/>
          <line x1="525.5" y1="104" x2="525.5" y2="72" stroke="var(--accent-ink)" stroke-width="1.6"/>
          <text x="358" y="132" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="var(--ink-muted)">${isEs ? "Claves dinámicas SVG: Sol (2ª) · Fa (4ª) · Do (3ª) + SMF MIDI" : "Dynamic SVG Clefs: Treble · Bass · Alto + Binary SMF MIDI"}</text>

          <!-- Flow Nodes -->
          <rect x="26" y="64" width="142" height="68" rx="3" fill="var(--bg-surface)" stroke="var(--ink-primary)"/>
          <text x="38" y="86" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="var(--accent)">P1 – P2 // CASUAL</text>
          <text x="38" y="104" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="var(--ink-secondary)">${isEs ? "Género y timbre" : "Genre &amp; timbre"}</text>
          <text x="38" y="120" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="var(--ink-muted)">FLAC / WebAudio</text>

          <line x1="168" y1="98" x2="196" y2="98" stroke="var(--ink-primary)" stroke-width="1.4"/>

          <rect x="196" y="64" width="140" height="68" rx="3" fill="var(--bg-surface)" stroke="var(--accent-ink)"/>
          <text x="208" y="86" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="var(--accent-ink)">${isEs ? "FILTRO CLAVE" : "CLEF FILTER"}</text>
          <text x="208" y="104" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="var(--ink-secondary)">${isEs ? "Instrumento → Clave" : "Instrument → Clef"}</text>
          <text x="208" y="120" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="var(--ink-muted)">Sol / Fa / Do 3ª</text>

          <!-- Row 2 -->
          <rect x="26" y="162" width="182" height="72" rx="3" fill="var(--bg-surface)" stroke="var(--ink-primary)"/>
          <text x="38" y="185" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="var(--ink-primary)">P3 – P7 // ${isEs ? "PRÁCTICO" : "PRACTICAL"}</text>
          <text x="38" y="204" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="var(--ink-secondary)">${isEs ? "Lectura, acordes, ritmo" : "Reading, chords, rhythm"}</text>
          <text x="38" y="222" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="var(--ink-muted)">${isEs ? "Pentagrama ciego SVG" : "Blind SVG staff input"}</text>

          <line x1="208" y1="198" x2="236" y2="198" stroke="var(--ink-primary)" stroke-width="1.4"/>

          <rect x="236" y="162" width="182" height="72" rx="3" fill="var(--bg-surface)" stroke="var(--ink-primary)"/>
          <text x="248" y="185" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="var(--ink-primary)">P8 – P9 // ${isEs ? "AVANZADO" : "ADVANCED"}</text>
          <text x="248" y="204" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="var(--ink-secondary)">${isEs ? "Modulación y contrapunto" : "Modulation &amp; counterpoint"}</text>
          <text x="248" y="222" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="var(--ink-muted)">RHOne / LHOne MIDI</text>

          <line x1="418" y1="198" x2="446" y2="198" stroke="var(--accent)" stroke-width="1.6"/>

          <rect x="446" y="162" width="168" height="72" rx="3" fill="var(--bg-paper)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="458" y="185" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="var(--accent)">${isEs ? "CORTE INMEDIATO" : "SUDDEN DEATH"}</text>
          <text x="458" y="204" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="var(--ink-secondary)">${isEs ? "Nivel + ítem exacto" : "Tier + exact item"}</text>
          <text x="458" y="222" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="var(--ink-muted)">0..9 → Fase 2</text>

          <!-- Phase 2 Banner -->
          <rect x="26" y="256" width="588" height="58" rx="3" fill="var(--bg-paper)" stroke="var(--rule-strong)"/>
          <text x="42" y="280" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="var(--accent-ink)">${isEs ? "FASE 2 // EVALUACIÓN PERCEPTUAL ALEATORIZADA" : "PHASE 2 // RANDOMIZED PERCEPTUAL EVALUATION"}</text>
          <text x="42" y="300" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="var(--ink-secondary)">${isEs ? "Reconocimiento · Escala 0–10 · Lapsos temporales · Exportación CSV/JSON (HTTP 206 + Docker)" : "Recognition · 0–10 Scale · Temporal timestamps · CSV/JSON Export (HTTP 206 + Docker)"}</text>
        </svg>
      `;

    case "java-fabric":
      return `
        <svg viewBox="0 0 560 220" width="100%" role="img" aria-label="GachaAddiction Fabric Java 25 Architecture">
          <rect x="6" y="6" width="548" height="208" rx="4" fill="var(--bg-elevated)" stroke="var(--rule-strong)"/>
          <text x="24" y="32" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="var(--accent-ink)">JAVA 25 · FABRIC LOADER 0.19.3+ · MINECRAFT 26.2</text>
          <line x1="24" y1="42" x2="536" y2="42" stroke="var(--rule)"/>
          <rect x="24" y="62" width="150" height="72" rx="3" fill="var(--bg-surface)" stroke="var(--ink-primary)"/>
          <text x="36" y="88" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="var(--ink-primary)">Loot Table Hook</text>
          <text x="36" y="108" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="var(--ink-secondary)">Vanilla + Datapacks</text>
          <text x="36" y="123" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="var(--ink-muted)">+ Lootr optional</text>

          <line x1="174" y1="98" x2="205" y2="98" stroke="var(--ink-primary)" stroke-width="1.3"/>
          <rect x="205" y="62" width="150" height="72" rx="3" fill="var(--bg-paper)" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="217" y="88" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="var(--accent)">Gacha Reel GUI</text>
          <text x="217" y="108" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="var(--ink-secondary)">Decoy items + Spin</text>
          <text x="217" y="123" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="var(--ink-muted)">Rarity border colors</text>

          <line x1="355" y1="98" x2="386" y2="98" stroke="var(--ink-primary)" stroke-width="1.3"/>
          <rect x="386" y="62" width="150" height="72" rx="3" fill="var(--bg-surface)" stroke="var(--ink-primary)"/>
          <text x="398" y="88" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="var(--ink-primary)">Player Input</text>
          <text x="398" y="108" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="var(--ink-secondary)">SPACE: skip reel</text>
          <text x="398" y="123" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="var(--ink-muted)">ESC: dismiss all</text>

          <rect x="24" y="152" width="512" height="40" rx="3" fill="var(--bg-surface)" stroke="var(--rule)"/>
          <text x="38" y="176" font-family="IBM Plex Mono, monospace" font-size="10" fill="var(--ink-secondary)">Gradle Build · Fabric API 0.156.0+ · Client &amp; Dedicated Server Verified</text>
        </svg>
      `;

    case "rewards-extension":
      return `
        <svg viewBox="0 0 560 220" width="100%" role="img" aria-label="Firefox Extension MV3 Architecture">
          <rect x="6" y="6" width="548" height="208" rx="4" fill="var(--bg-elevated)" stroke="var(--rule-strong)"/>
          <text x="24" y="32" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="var(--accent)">FIREFOX WEBEXTENSION · MANIFEST V3</text>
          <line x1="24" y1="42" x2="536" y2="42" stroke="var(--rule)"/>
          <rect x="24" y="64" width="158" height="70" rx="3" fill="var(--bg-surface)" stroke="var(--ink-primary)"/>
          <text x="36" y="88" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="var(--ink-primary)">tabs.onUpdated</text>
          <text x="36" y="107" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="var(--ink-secondary)">Google / DDG / Brave</text>
          <text x="36" y="122" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="var(--ink-muted)">extract ?q=...</text>

          <line x1="182" y1="99" x2="206" y2="99" stroke="var(--ink-primary)" stroke-width="1.3"/>
          <rect x="206" y="64" width="154" height="70" rx="3" fill="var(--bg-surface)" stroke="var(--accent-ink)"/>
          <text x="218" y="88" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="var(--accent-ink)">storage.session</text>
          <text x="218" y="107" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="var(--ink-secondary)">5s deduplication</text>
          <text x="218" y="122" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="var(--ink-muted)">TTL leak cleanup</text>

          <line x1="360" y1="99" x2="384" y2="99" stroke="var(--ink-primary)" stroke-width="1.3"/>
          <rect x="384" y="64" width="152" height="70" rx="3" fill="var(--bg-paper)" stroke="var(--accent)"/>
          <text x="396" y="88" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="var(--accent)">Bing BG + Alarm</text>
          <text x="396" y="107" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="var(--ink-secondary)">Background tab</text>
          <text x="396" y="122" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="var(--ink-muted)">Auto-close 10 s</text>

          <rect x="24" y="152" width="512" height="40" rx="3" fill="var(--bg-surface)" stroke="var(--rule)"/>
          <text x="38" y="176" font-family="IBM Plex Mono, monospace" font-size="10" fill="var(--ink-secondary)">gecko strict_min_version 142.0 · permissions: tabs, alarms, storage</text>
        </svg>
      `;

    case "linux-infra":
      return `
        <svg viewBox="0 0 560 180" width="100%" role="img" aria-label="Rocky Linux Bash Installer Flow">
          <rect x="6" y="6" width="548" height="168" rx="4" fill="var(--bg-elevated)" stroke="var(--rule-strong)"/>
          <text x="22" y="30" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="var(--accent-ink)">ROCKY LINUX / RHEL · BASH PROVISIONING</text>
          <line x1="22" y1="40" x2="538" y2="40" stroke="var(--rule)"/>
          <rect x="22" y="58" width="160" height="58" rx="3" fill="var(--bg-surface)" stroke="var(--ink-primary)"/>
          <text x="32" y="82" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="var(--ink-primary)">installer_reqs.sh</text>
          <text x="32" y="100" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-secondary)">avahi + Docker + SnapRAID</text>
          <line x1="182" y1="87" x2="202" y2="87" stroke="var(--ink-primary)" stroke-width="1.3"/>
          <rect x="202" y="58" width="160" height="58" rx="3" fill="var(--bg-surface)" stroke="var(--accent)"/>
          <text x="212" y="82" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="var(--accent)">Installer.sh</text>
          <text x="212" y="100" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-secondary)">Cosmic Cloud setup</text>
          <line x1="362" y1="87" x2="382" y2="87" stroke="var(--ink-primary)" stroke-width="1.3"/>
          <rect x="382" y="58" width="156" height="58" rx="3" fill="var(--bg-surface)" stroke="var(--ink-primary)"/>
          <text x="392" y="82" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="var(--ink-primary)">Firewall / Uninstall</text>
          <text x="392" y="100" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-secondary)">Ports &amp; rollback</text>
          <text x="22" y="148" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="var(--ink-muted)">$ sudo ./installer_requirements.sh &amp;&amp; sudo ./Installer.sh &amp;&amp; sudo ./Firewall.sh</text>
        </svg>
      `;

    case "docker-omeka":
      return `
        <svg viewBox="0 0 560 180" width="100%" role="img" aria-label="Omeka Docker Compose Topology">
          <rect x="6" y="6" width="548" height="168" rx="4" fill="var(--bg-elevated)" stroke="var(--rule-strong)"/>
          <text x="22" y="30" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="var(--accent-ink)">DOCKER COMPOSE · BRIDGE NETWORK omeka-net</text>
          <line x1="22" y1="40" x2="538" y2="40" stroke="var(--rule)"/>
          <rect x="22" y="56" width="150" height="84" rx="3" fill="var(--bg-surface)" stroke="var(--ink-primary)"/>
          <text x="34" y="80" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="var(--ink-primary)">Host Volumes</text>
          <text x="34" y="99" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-secondary)">./mysql</text>
          <text x="34" y="114" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-secondary)">./files (www-data)</text>
          <text x="34" y="129" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-secondary)">./config/database.ini</text>
          <line x1="172" y1="98" x2="200" y2="98" stroke="var(--ink-primary)" stroke-width="1.3"/>
          <rect x="200" y="56" width="160" height="84" rx="3" fill="var(--bg-paper)" stroke="var(--accent)"/>
          <text x="212" y="80" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="var(--accent)">omeka-s (:8080)</text>
          <text x="212" y="100" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-secondary)">elestio/omeka:latest</text>
          <text x="212" y="118" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-muted)">cosmic-compose.json</text>
          <line x1="360" y1="98" x2="388" y2="98" stroke="var(--ink-primary)" stroke-width="1.3"/>
          <rect x="388" y="56" width="150" height="84" rx="3" fill="var(--bg-surface)" stroke="var(--accent-ink)"/>
          <text x="400" y="80" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="var(--accent-ink)">db (MariaDB 10.11)</text>
          <text x="400" y="100" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-secondary)">Schema: omeka</text>
          <text x="400" y="118" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-muted)">Isolated bridge</text>
        </svg>
      `;

    case "audio-suite":
      return `
        <svg viewBox="0 0 560 180" width="100%" role="img" aria-label="Python Audio and Metadata Pipeline">
          <rect x="6" y="6" width="548" height="168" rx="4" fill="var(--bg-elevated)" stroke="var(--rule-strong)"/>
          <text x="22" y="30" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="var(--accent)">PYTHON AUDIO TOOLKIT · FFMPEG · MUTAGEN · SPOTIPY</text>
          <line x1="22" y1="40" x2="538" y2="40" stroke="var(--rule)"/>
          <rect x="22" y="58" width="160" height="74" rx="3" fill="var(--bg-surface)" stroke="var(--ink-primary)"/>
          <text x="34" y="82" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="var(--ink-primary)">Sincronizador</text>
          <text x="34" y="100" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-secondary)">FLAC/WAV → MP3 320k</text>
          <text x="34" y="116" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-muted)">Artista / Álbum</text>
          <line x1="182" y1="95" x2="202" y2="95" stroke="var(--ink-primary)" stroke-width="1.3"/>
          <rect x="202" y="58" width="160" height="74" rx="3" fill="var(--bg-surface)" stroke="var(--accent-ink)"/>
          <text x="214" y="82" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="var(--accent-ink)">Coverart-Fix</text>
          <text x="214" y="100" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-secondary)">Pillow LANCZOS</text>
          <text x="214" y="116" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-muted)">500 × 500 px APIC</text>
          <line x1="362" y1="95" x2="382" y2="95" stroke="var(--ink-primary)" stroke-width="1.3"/>
          <rect x="382" y="58" width="156" height="74" rx="3" fill="var(--bg-paper)" stroke="var(--accent)"/>
          <text x="394" y="82" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="var(--accent)">Add-Genre + TTS</text>
          <text x="394" y="100" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-secondary)">Spotify Web API</text>
          <text x="394" y="116" font-family="IBM Plex Mono, monospace" font-size="9" fill="var(--ink-muted)">+ Texto a Voz REPL</text>
        </svg>
      `;

    default:
      return "";
  }
}
