# cybersecurity-lab

## TRIO Business Advisor

A CLI chatbot that routes your business questions to the right world-class expert:

- **Alex Hormozi** — pricing, offers, revenue, unit economics
- **Russell Brunson** — funnels, lead gen, email sequences, conversions
- **Gary Vaynerchuk** — social media, content strategy, audience building

### Setup

```bash
pip install -r requirements.txt
export ANTHROPIC_API_KEY=your_key_here
python trio_advisor.py
```

Add `--debug` to see prompt cache statistics per request:

```bash
python trio_advisor.py --debug
```

### Usage

Just ask a business question. TRIO automatically detects which expert fits best and answers in their voice. Type `quit` to exit.
