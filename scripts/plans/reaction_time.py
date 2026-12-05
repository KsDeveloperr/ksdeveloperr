"""Scene plan for "What If Your Reaction Time Was 10x Faster?" (Midnight Light style).

One entry per sentence of the voiceover. Each entry: visual, on-screen text cues and SFX cues.
Cues are (trigger_word, value); the trigger word is matched inside that sentence and the cue
lands on that word's start time from whisperX. Run:
    python3 scripts/plans/reaction_time.py
to write src/ReactionTime/plan.json and channel/plan-reaction-time.md.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
FPS = 30

SCENES = [  # (first sentence index, scene title, ambience)
    (0, "Cold open: the café", "cafe"),
    (15, "The numbers + title", "lab"),
    (21, "The lab: brain vs body", "lab"),
    (32, "The limit and the trick", "lab"),
    (42, "The street", "street"),
    (51, "The game", "room"),
    (61, "Tennis", "crowd"),
    (70, "Coach Dana: cricket", "crowd"),
    (75, "Fencing", "crowd"),
    (79, "Sprint: the false start", "crowd"),
    (93, "Racing", "engine"),
    (102, "The cost", "night"),
    (115, "The final", "engine"),
    (130, "The choice", None),
    (147, "Aftermath and café callback", "cafe"),
    (161, "The stranger", "night"),
    (168, "Is any of this real?", "lab"),
    (175, "Question, subscribe, Part 2", "lab"),
]

# fmt: off
P = [
 # 0 Cold open
 dict(v="Café exterior draws on; morning sun arc in orange", t=[("tuesday","TUESDAY · 08:14")], s=[("it's","ding")]),
 dict(v="Push inside: you at a table, cup draws on; caption leader to you", t=[("you're","SUBJECT: YOU"),("flat","FLAT WHITE")], s=[("cafe","switch")]),
 dict(v="Camera pushes to the counter; Maya (hair bun) draws on and spins, orange arc", t=[("maya","MAYA")], s=[("turns","whoosh")]),
 dict(v="Tray tilts; live angle arc", t=[("tips","17°")], s=[("tray","rattle")]),
 dict(v="Glass slides off, dashed fall trail; stopwatch HUD starts", t=[("glass","HUD 0.000 S")], s=[("slides","slide"),("edge","whip")]),
 dict(v="FREEZE: glass turns orange, stopwatch slows, ambience drops", t=[("hangs","PERCEIVED SPEED ×0.1")], s=[("and","timestop")]),
 dict(v="Close-up: glass rotates once, rotation arc", t=[("once","ROTATION 1")], s=[("turn","shimmer")]),
 dict(v="Glass rotates a second time", t=[("twice","ROTATION 2")], s=[("twice","tick")]),
 dict(v="Droplet peels off the rim; orbit ring draws round it like a planet", t=[("drop","OBJECT 02 · DROPLET")], s=[("planet","shimmer")]),
 dict(v="Wide: you lean across, arm arc", t=[], s=[("lean","whoosh")]),
 dict(v="Hand closes on the glass; glass turns back to cyan", t=[("air","v = 0")], s=[("air","clink")]),
 dict(v="Glass set back on the tray", t=[], s=[("tray","clink")]),
 dict(v="Maya's eye-lines (dashed) point at the tray, '?' over her head", t=[("stares","?")], s=[("stares","tick")]),
 dict(v="Eye-lines swing to you", t=[], s=[("you","whip")]),
 dict(v="Speech bubble outline types her line", t=[("did","DID YOU JUST… HOW?")], s=[]),
 # 15 numbers + title
 dict(v="Café erases; big '?' draws on an empty grid", t=[("good","GOOD QUESTION")], s=[("good","switch")]),
 dict(v="Average person + EYE → BRAIN → HAND diagram; timing bar fills", t=[("most","AVERAGE PERSON"),("quarter","≈ ¼ SECOND")], s=[("react","tick")]),
 dict(v="Big readout: 0.250 s", t=[("250","250 MS")], s=[("250","switch")]),
 dict(v="You appear beside them", t=[("you","YOU")], s=[("you","whip")]),
 dict(v="Your bar is 1/10 the length; readout 0.025 s in orange", t=[("25","25 MS")], s=[("25","ding")]),
 dict(v="TITLE CARD: the question types on, large, centred", t=[("what","WHAT IF YOUR REACTION TIME WAS 10× FASTER?")], s=[("what","shimmer"),("faster","thump")]),
 # 21 lab
 dict(v="Lab draws on: desk, monitors, window", t=[("first","LESSON 1")], s=[("here's","switch")]),
 dict(v="Split: brain glows orange vs body stays cyan", t=[("brain","BRAIN ×10"),("body","BODY ×1")], s=[("upgrade","ding")]),
 dict(v="Doctor (glasses) + a 5×8 wall of lights", t=[("doctor","DOCTOR")], s=[("lights","switch")]),
 dict(v="One light flashes orange; your hand hits it", t=[("hit","HITS 1")], s=[("flashes","beep"),("hit","tick")]),
 dict(v="Another light flashes", t=[], s=[("another","beep")]),
 dict(v="Hit again", t=[("hit","HITS 2")], s=[("hit","tick")]),
 dict(v="Counter races to 100; doctor's pen stops", t=[("hundred","HITS 100")], s=[("after","tick"),("stops","thump")]),
 dict(v="Monitor: EYES and BRAIN bars shoot to ×10", t=[("eyes","EYES ×10 · BRAIN ×10")], s=[("quicker","switch")]),
 dict(v="Arm muscle outline with a '?' gauge", t=[("muscles","MUSCLES ?")], s=[("muscles","tick")]),
 dict(v="Gauge settles at ×1", t=[("normal","MUSCLES ×1")], s=[("normal","thump")]),
 dict(v="Orange line slams across: the limit", t=[("limit","YOUR LIMIT")], s=[("limit","thump")]),
 # 32 limit + trick
 dict(v="Two timelines: SEE marker early, MOVE bar at human speed", t=[("see","SEE"),("move","MOVE")], s=[("early","whoosh")]),
 dict(v="Pulse travels brain → hand along a nerve line", t=[("120","≈ 120 M/S")], s=[("signals","shimmer")]),
 dict(v="Nerve line ticks green; 'SPEED' crossed out", t=[("never","NOT THE PROBLEM")], s=[("problem","tick")]),
 dict(v="Decision node in the brain lights orange", t=[("deciding","DECIDING")], s=[("deciding","ding")]),
 dict(v="Row of people still noticing ('…') vs you already decided (✓)", t=[("decide","DECIDED")], s=[("before","whip")]),
 dict(v="Notebook page flips open", t=[("trick","THE TRICK")], s=[("learn","page-turn")]),
 dict(v="Short arrow draws", t=[("small","SMALL MOVES")], s=[("small","tick")]),
 dict(v="Arrow starts early on a timeline", t=[("early","EARLY MOVES")], s=[("early","tick")]),
 dict(v="Runner vs a spinning globe; OUTRUN crossed out", t=[("outrun","OUTRUN ✗")], s=[("outrun","whip")]),
 dict(v="You reach the flag first", t=[("first","FIRST")], s=[("first","ding")]),
 # 42 street
 dict(v="Street draws on: buildings, bike lane", t=[("street","STREET")], s=[("street","switch")]),
 dict(v="Man walking; phone slips from his pocket, fall trail", t=[], s=[("slips","slide")]),
 dict(v="Your hand catches it above his knee", t=[("catch","CAUGHT")], s=[("catch","thump")]),
 dict(v="Car door swings open, angle arc", t=[], s=[("swings","door")]),
 dict(v="You pull the cyclist back, dashed path", t=[], s=[("pull","whoosh")]),
 dict(v="Cyclist's eye-line misses the door", t=[("never","UNAWARE")], s=[("door","tick")]),
 dict(v="Toddler; balloon starts rising, dashed path", t=[], s=[("balloon","shimmer")]),
 dict(v="Balloon drifts off; you shrug", t=[("go","LET GO")], s=[("fine","tick")]),
 dict(v="Label", t=[("fast","FAST ≠ HERO")], s=[("hero","thump")]),
 # 51 game
 dict(v="Bedroom desk + monitor draws on", t=[], s=[("home","switch"),("game","keys")]),
 dict(v="Monitor shows a strip of 128 update bars", t=[("128","128 UPDATES / S")], s=[("update","tick")]),
 dict(v="Bars spread apart from your point of view", t=[("fast","TO YOU: SLOW")], s=[("not","switch")]),
 dict(v="Screen splits into slides", t=[("slideshow","SLIDESHOW")], s=[("slideshow","shutter-modern")]),
 dict(v="Enemies with wavy honey lines round them", t=[("honey","×0.1")], s=[("stuck","slide")]),
 dict(v="Win counter climbs to 30", t=[("30","WINS 30")], s=[("row","ding")]),
 dict(v="BANNED stamp in orange", t=[("banned","BANNED")], s=[("banned","thump")]),
 dict(v="Report form field", t=[("reason","REASON:")], s=[("reason","tick")]),
 dict(v="Field types the reason", t=[("inhuman","INHUMAN REACTION SPEED")], s=[("inhuman","keys")]),
 dict(v="You shrug", t=[("fair","FAIR.")], s=[]),
 # 61 tennis
 dict(v="Checklist: CHEAT-PROOF SPORT", t=[("nobody","NO CHEATING POSSIBLE")], s=[("try","switch")]),
 dict(v="Tennis court draws on (top view)", t=[("tennis","TENNIS")], s=[("tennis","hit")]),
 dict(v="Serve: dashed path across the court; timer", t=[("half","≈ 0.5 S")], s=[("crosses","whip")]),
 dict(v="Normal player: '?'", t=[("guess","GUESS")], s=[("guess","tick")]),
 dict(v="You: the same serve reads 5.0 s", t=[("five","5.0 S")], s=[("five","shimmer")]),
 dict(v="Spin arrows, corner target, 'z'", t=[("spin","SPIN"),("corner","CORNER"),("yawn","YAWN")], s=[("spin","tick"),("corner","hit")]),
 dict(v="Scoreboard set 1", t=[("six","6–0")], s=[("six","ding")]),
 dict(v="Scoreboard set 2", t=[("six","6–0")], s=[("six","ding")]),
 dict(v="Club captain with clipboard: two form fields", t=[("number","NUMBER?"),("doctors","DOCTOR?")], s=[("captain","page-turn")]),
 # 70 dana / cricket
 dict(v="Calendar flips a month; Coach Dana (cap) draws on", t=[("dana","COACH DANA")], s=[("month","page-turn")]),
 dict(v="Bowling machine draws on", t=[("150","150 KM/H")], s=[("cricket","switch"),("150","thump")]),
 dict(v="Ball's dashed path; timer", t=[("half","< 0.5 S")], s=[("reaches","whip")]),
 dict(v="Seam spins slowly like fan blades", t=[("seams","SEAM")], s=[("spin","shimmer")]),
 dict(v="Hit counter: every ball", t=[("every","ALL HIT")], s=[("hit","hit")]),
 # 75 fencing
 dict(v="Fencing strip draws on", t=[("fencing","FENCING")], s=[("fencing","switch")]),
 dict(v="Opponent lunges (trail); you're already gone (ghost outline)", t=[], s=[("lunges","whoosh"),("gone","whip")]),
 dict(v="Dana's clipboard", t=[], s=[("writes","page-turn")]),
 dict(v="One word writes on", t=[("ridiculous","RIDICULOUS")], s=[("ridiculous","tick")]),
 # 79 sprint
 dict(v="Running track lanes draw on", t=[("sprinting","SPRINT")], s=[("sprinting","switch")]),
 dict(v="A wall pushes back at you", t=[("world","THE RULES")], s=[("back","thump")]),
 dict(v="Timeline 0 → 0.1 s with an orange danger zone", t=[("tenth","< 0.100 S")], s=[("gun","bang")]),
 dict(v="Zone labelled", t=[("false","FALSE START")], s=[("false","buzzer")]),
 dict(v="Rule-book page", t=[("human","'NO HUMAN CAN'"),("guessed","= GUESSED")], s=[("rule","page-turn")]),
 dict(v="Bolt silhouette outline + readouts", t=[("bolt","USAIN BOLT · BERLIN 2009"),("9.58","9.58"),("0.146","RT 0.146")], s=[("9.58","tick"),("0.146","tick")]),
 dict(v="You", t=[("yours","YOU")], s=[("yours","whip")]),
 dict(v="Your readout, under the 0.100 line, orange", t=[("0.025","RT 0.025")], s=[("0.025","ding")]),
 dict(v="Results board draws on", t=[("results","RESULTS")], s=[("results","switch")]),
 dict(v="Names fill in white", t=[], s=[("white","tick")]),
 dict(v="Your row, last, orange", t=[("red","YOU · DSQ")], s=[("red","buzzer")]),
 dict(v="Stamp", t=[("disqualified","DISQUALIFIED")], s=[("disqualified","thump")]),
 dict(v="Dana laughing (lines around her)", t=[], s=[]),
 dict(v="Label", t=[("early","WANTS YOU EARLY")], s=[("early","ding")]),
 # 93 racing
 dict(v="Start-light gantry draws on", t=[("racing","RACING")], s=[("racing","switch")]),
 dict(v="Five lights go out; F1 readout", t=[("tenths","F1 ≈ 0.2 S")], s=[("lights","beep")]),
 dict(v="Your readout, orange", t=[("hundredths","YOU 0.02 S")], s=[("hundredths","whip")]),
 dict(v="Junior single-seater outline", t=[("junior","JUNIOR SINGLE-SEATERS")], s=[("start","rev")]),
 dict(v="Steering wheel: tiny early inputs", t=[("small","SMALL · EARLY")], s=[("small","tick")]),
 dict(v="Other cars with syrup lines", t=[("syrup","×0.1")], s=[("syrup","slide")]),
 dict(v="Finish line; gap readout", t=[("eleven","+11.0 S")], s=[("eleven","ding")]),
 dict(v="Podium", t=[], s=[("happy","cheer")]),
 dict(v="Your smile line flattens", t=[], s=[]),
 # 102 cost
 dict(v="Grid dims; everything slows", t=[("nobody","THE COST")], s=[("nobody","timestop")]),
 dict(v="Clock hand crawling", t=[("slower","EVERYTHING ×0.1")], s=[("slower","tick")]),
 dict(v="Voice note bar stretches 0:30 → 5:00", t=[("voice","0:30"),("five","→ 5:00")], s=[("voice","beep")]),
 dict(v="Friends' speech bubble; your laugh mark lands before the punchline", t=[("punchline","PUNCHLINE")], s=[("punchline","tick")]),
 dict(v="You complete their bubbles", t=[("finishing","…")], s=[("finishing","tick")]),
 dict(v="Phone: no calls", t=[("calling","0 CALLS")], s=[]),
 dict(v="Kettle progress bar crawls; snowflake draws", t=[("kettle","WAITING…")], s=[("winter","shimmer")]),
 dict(v="Night: you lying down; heartbeat line", t=[("heartbeats","♥")], s=[("count","heartbeat")]),
 dict(v="Beats spread further apart", t=[("further","INTERVAL ↑")], s=[("further","heartbeat")]),
 dict(v="Maya draws on in warm orange", t=[("maya","MAYA")], s=[("maya","shimmer")]),
 dict(v="Her speech waveform stretches", t=[("slowly","SLOW · ON PURPOSE")], s=[]),
 dict(v="Her bubble", t=[("enjoy","SO YOU CAN ENJOY IT")], s=[]),
 dict(v="Both of you, side by side", t=[], s=[("do","ding")]),
 # 115 final
 dict(v="Title", t=[("championship","CHAMPIONSHIP FINAL")], s=[("championship","thump")]),
 dict(v="Lap board", t=[("last","LAST LAP")], s=[("lap","beep")]),
 dict(v="Top-view track: you P2 behind the leader", t=[("second","P2")], s=[("gearbox","rev")]),
 dict(v="Leader's car snaps sideways, rotation arc", t=[("sideways","SIDEWAYS")], s=[("snaps","screech")]),
 dict(v="Leader's view", t=[("instant","INSTANT")], s=[]),
 dict(v="Your view: same moment, slowed", t=[("weather","×0.1")], s=[("weather","timestop")]),
 dict(v="Car hits the barrier, spins back across the track", t=[("else","!")], s=[("barrier","crash"),("spin","whoosh")]),
 dict(v="Marshal (vest stripes) runs out; paths cross", t=[("marshal","MARSHAL")], s=[("marshal","alarm")]),
 dict(v="Timer", t=[("half","0.5 S")], s=[("half","tick")]),
 dict(v="Your timer", t=[("five","5.0 S")], s=[("five","shimmer")]),
 dict(v="Gap on the inside, dashed corridor", t=[("gap","GAP")], s=[("gap","switch")]),
 dict(v="Trophy outline", t=[("champion","CHAMPION")], s=[("champion","ding")]),
 dict(v="Arrow turns in", t=[("turn","TURN IN")], s=[("turn","whip")]),
 dict(v="Path between his car and the marshal", t=[("between","SHIELD")], s=[("between","tick")]),
 dict(v="Trophy crossed out", t=[("lose","LOSE EVERYTHING")], s=[("lose","thump")]),
 # 130 choice (silence)
 dict(v="All sound drops; music note crossed", t=[("music","NO MUSIC")], s=[]),
 dict(v="Crowd icon crossed", t=[("crowd","NO CROWD")], s=[]),
 dict(v="Only you and a 5.0 s countdown", t=[("five","5.0 S")], s=[("five","heartbeat")]),
 dict(v="YOUR LIMIT label returns (callback)", t=[("limit","YOUR LIMIT")], s=[]),
 dict(v="Hands ×1", t=[("hands","HANDS ×1")], s=[("hands","tick")]),
 dict(v="Big late arrow crossed out", t=[("late","LATE ✗")], s=[("late","tick")]),
 dict(v="Timeline: your mark 0.1 s ahead", t=[("tenth","+0.1 S")], s=[("tenth","shimmer")]),
 dict(v="Small arrow", t=[("small","SMALL")], s=[("small","tick")]),
 dict(v="Early marker", t=[("early","EARLY")], s=[("early","tick")]),
 dict(v="Steering readout nudges", t=[("steering","STEER")], s=[("steering","tick")]),
 dict(v="Brake bar nudges", t=[("brake","BRAKE")], s=[("brake","tick")]),
 dict(v="Gap closes", t=[("gap","GAP ✗")], s=[("gap","whip")]),
 dict(v="Your car meets his car", t=[], s=[("meets","crash")]),
 dict(v="Spark lines", t=[("metal","METAL ON METAL")], s=[("metal","rattle")]),
 dict(v="Distance readout to the marshal", t=[("meter","1 M")], s=[("meter","thump")]),
 dict(v="Car in the gravel", t=[], s=[("gravel","slide")]),
 dict(v="Position board", t=[("last","P LAST")], s=[("last","thump")]),
 # 147 aftermath + café
 dict(v="Phone: view counter climbs to 3,000,000", t=[("million","3,000,000 VIEWS")], s=[("clip","ding")]),
 dict(v="Winner crossed out", t=[("winner","WINNER ✗")], s=[("winner","tick")]),
 dict(v="Headline types on", t=[("driver","THE DRIVER WHO TURNED THE WRONG WAY")], s=[("purpose","shimmer")]),
 dict(v="Café redraws (callback)", t=[("morning","NEXT MORNING")], s=[("morning","ding")]),
 dict(v="Maya brings the cup", t=[], s=[("flat","clink")]),
 dict(v="Elbow catches a glass", t=[], s=[("elbow","whoosh")]),
 dict(v="Glass tips off the counter, fall trail", t=[], s=[("tips","slide")]),
 dict(v="You, still (no orange)", t=[("move","HOLD")], s=[]),
 dict(v="Maya catches it; glass turns orange", t=[("catches","CAUGHT")], s=[("catches","clink")]),
 dict(v="Label", t=[("barely","BARELY")], s=[("barely","tick")]),
 dict(v="Maya grins", t=[], s=[]),
 dict(v="Her bubble", t=[("practicing","I'VE BEEN PRACTISING")], s=[("practicing","shimmer")]),
 dict(v="Text types on", t=[("fast","BEING FAST")], s=[]),
 dict(v="Text types on", t=[("knowing","KNOWING WHAT TO DO WITH THE EXTRA TIME")], s=[("time","ding")]),
 # 161 stranger
 dict(v="Car park: grey car outline, window down", t=[], s=[("car","rev")]),
 dict(v="Woman outline (sunglasses)", t=[("woman","UNKNOWN")], s=[]),
 dict(v="Readout", t=[("0.02","+0.02 S LATE")], s=[("0.02","tick")]),
 dict(v="Bubble", t=[("fix","WE CAN FIX THAT")], s=[("fix","thump")]),
 dict(v="Your bubble", t=[("fix","FIX IT FOR WHAT?")], s=[]),
 dict(v="Her line types; a car icon crossed out", t=[("car","NOT A CAR")], s=[("car","timestop")]),
 dict(v="Door opens", t=[], s=[("door","door")]),
 # 168 real?
 dict(v="Big question card", t=[("real","IS ANY OF THIS REAL?")], s=[("so","switch")]),
 dict(v="Answer", t=[("partly","PARTLY")], s=[("partly","tick")]),
 dict(v="Fact card 1", t=[("false","< 0.100 S = FALSE START · WORLD ATHLETICS")], s=[("false","ding")]),
 dict(v="Fact card 2", t=[("bolt","BOLT · 9.58 · RT 0.146 · 2009")], s=[("0.146","ding")]),
 dict(v="Fact card 3", t=[("120","NERVE SIGNALS ≈ 120 M/S")], s=[("120","ding")]),
 dict(v="Question", t=[("10","10× FASTER?")], s=[("10","tick")]),
 dict(v="Answer", t=[("not","NOT YET")], s=[("not","thump")]),
 # 175 CTA
 dict(v="Two choices split screen: GAP + TROPHY vs TURN THE WHEEL", t=[("gap","TAKE THE GAP"),("wheel","TURN THE WHEEL")], s=[("comments","switch")]),
 dict(v="Subscribe button draws and pulses", t=[("subscribe","SUBSCRIBE")], s=[("subscribe","ding")]),
 dict(v="PART 2 badge + end screen hold (4 s)", t=[("part","PART 2")], s=[("part","shimmer")]),
]
# fmt: on


def norm(w: str) -> str:
    w = w.strip().lower().replace("’", "'")
    return re.sub(r"^[^\w]+|[^\w]+$", "", w) if not re.match(r"^\d+(\.\d+)?[.,?!]*$", w) else w.rstrip(".,?!")


def sentences(words):
    out, cur = [], []
    for i, w in enumerate(words):
        cur.append(w)
        t = w["text"].strip()
        split_here = (t.endswith((".", "?", "!")) and not t.endswith("...")) or i in (1069, 1073)
        if split_here:
            out.append(cur)
            cur = []
    if cur:
        out.append(cur)
    return out


def main():
    words = json.loads((ROOT / "public/voiceover.captions.json").read_text())
    sents = sentences(words)
    assert len(sents) == len(P), f"{len(sents)} sentences vs {len(P)} plan entries"
    frames = lambda ms: round(ms / 1000 * FPS)
    plan, errors = [], []
    for i, (s, p) in enumerate(zip(sents, P)):
        toks = [norm(w["text"]) for w in s]
        def at(word):
            word = word.lower()
            for w, tk in zip(s, toks):
                if tk == word or tk.startswith(word):
                    return frames(w["startMs"])
            errors.append(f"#{i}: '{word}' not in: {' '.join(toks)}")
            return frames(s[0]["startMs"])
        plan.append({
            "i": i,
            "start": frames(s[0]["startMs"]),
            "end": frames(s[-1]["endMs"]),
            "text": "".join(w["text"] for w in s).strip(),
            "visual": p["v"],
            "onscreen": [{"at": at(w), "word": w, "text": t} for w, t in p["t"]],
            "sfx": [{"at": at(w), "word": w, "file": f} for w, f in p["s"]],
        })
    if errors:
        print("\n".join(errors))
        sys.exit(1)
    scenes = []
    for k, (first, title, amb) in enumerate(SCENES):
        last = SCENES[k + 1][0] - 1 if k + 1 < len(SCENES) else len(plan) - 1
        scenes.append({"title": title, "ambience": amb, "from": plan[first]["start"] if first else 0, "first": first, "last": last})
    out = ROOT / "src/ReactionTime/plan.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps({"fps": FPS, "scenes": scenes, "sentences": plan}, indent=1, ensure_ascii=False))

    tc = lambda f: f"{f // FPS // 60}:{f // FPS % 60:02d}.{round(f % FPS / FPS * 10)}"
    md = ["# Plan: What If Your Reaction Time Was 10× Faster?", "",
          "Style: Midnight Light (CLAUDE.md). Every cue is timed to the start of its trigger word (whisperX). 30 fps.", ""]
    for sc in scenes:
        md += [f"## {sc['title']}  ({tc(plan[sc['first']]['start'])}–{tc(plan[sc['last']]['end'])}) · ambience: {sc['ambience'] or 'silence'}", "",
               "| # | Time | Line | Visual | On-screen text (on word) | SFX (on word) |", "|---|---|---|---|---|---|"]
        for p in plan[sc["first"]: sc["last"] + 1]:
            t = "<br>".join(f"`{o['text']}` @{o['word']} {tc(o['at'])}" for o in p["onscreen"]) or "–"
            x = "<br>".join(f"{s['file']} @{s['word']} {tc(s['at'])}" for s in p["sfx"]) or "–"
            md.append(f"| {p['i']} | {tc(p['start'])} | {p['text']} | {p['visual']} | {t} | {x} |")
        md.append("")
    (ROOT / "channel/plan-reaction-time.md").write_text("\n".join(md))
    print(f"ok: {len(plan)} sentences, {sum(len(p['onscreen']) for p in plan)} text cues, {sum(len(p['sfx']) for p in plan)} sfx cues")


if __name__ == "__main__":
    main()
