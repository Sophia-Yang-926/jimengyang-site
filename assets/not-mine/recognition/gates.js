// Classifiers from NOT MINE's installation sketch, lines 2494–2659.
// The same logic handles saved frames in the portfolio and live board input in p5.js.
'use strict';
const REQUIRED_LABELS = ["door_present", "door_removed", "placing"];

// Check the starting position before counting positive readings.
class DoorGate {
  constructor(options = {}) {
    this.options = {
      confidence: .90,
      neutralMs: 400,
      minSamples: 3,
      removalConfidence: .80,
      clearConfidence: .80,
      positiveMs: 800,
      windowMs: 1200,
      minPositiveSamples: 3,
      positiveFraction: .75,
      maxGapMs: 750,
      ...options
    };
    this.context = null;
    this.reset();
  }
  reset() {
    this.armed = false;
    this.fired = false;
    this.kind = null;
    this.since = 0;
    this.count = 0;
    this.last = null;
    this.removalWindow = [];
  }
  sync(context, enabled = true) {
    if (context !== this.context || !enabled) this.reset();
    this.context = context;
  }
  observe(label, probability, now, context, enabled = true) {
    this.sync(context, enabled);
    if (!enabled || !Number.isFinite(now) || this.fired) return false;
    if (this.last !== null && (
        now < this.last || now - this.last > this.options.maxGapMs))
      this.reset();
    this.last = now;
    if (!Number.isFinite(probability) || probability < 0 || probability > 1 || !REQUIRED_LABELS.includes(label)) {
      this.kind = null;
      this.count = 0;
      this.removalWindow = [];
      return false;
    }
    if (label === "door_present" && probability >= this.options.confidence) {
      this.removalWindow = [];
      if (this.kind !== "neutral") {
        this.kind = "neutral";
        this.since = now;
        this.count = 1;
      }
      else this.count++;
      if (this.count >= this.options.minSamples &&
          now - this.since >= this.options.neutralMs)
        this.armed = true;
      return false;
    }
    this.kind = null;
    this.count = 0;
    if (!this.armed || ((label === "door_present" || label === "placing") && probability >= this.options.clearConfidence)) {
      this.removalWindow = [];
      return false;
    }
    const positive = label === "door_removed" && probability >= this.options.removalConfidence;
    this.removalWindow = this.removalWindow.filter(frame => now - frame.at <= this.options.windowMs);
    // Count uncertain frames against the vote only after the first clear removal.
    while (this.removalWindow.length && !this.removalWindow[0].positive) this.removalWindow.shift();
    if (!this.removalWindow.length && !positive) return false;
    this.removalWindow.push({ at: now, positive });
    const positives = this.removalWindow.filter(frame => frame.positive).length;
    const coveredMs = now - this.removalWindow[0].at;
    if (positive && coveredMs >= this.options.positiveMs && positives >= this.options.minPositiveSamples &&
        positives / this.removalWindow.length >= this.options.positiveFraction) {
      this.fired = true;
      this.armed = false;
      return true;
    }
    return false;
  }
}

const MOUTH_LABELS = ["mouth_idle", "mouth_on_grandma", "mouth_on_man", "mouth_invalid"];
class MouthGate extends DoorGate {
  constructor(options = {}) { super({ confidence: .65, ...options }); }
  observePredictions(predictions, now, context, enabled = true) {
    const values = Object.fromEntries((predictions || []).map(p => [String(p.className).trim().toLowerCase(), p.probability]));
    if (MOUTH_LABELS.some(label => !Number.isFinite(values[label]) || values[label] < 0 || values[label] > 1) ||
        Math.abs(MOUTH_LABELS.reduce((sum, label) => sum + values[label], 0) - 1) > .02)
      return super.observe("invalid", NaN, now, context, enabled);
    if (values.mouth_idle >= this.options.confidence)
      return super.observe("door_present", values.mouth_idle, now, context, enabled);
    if (values.mouth_invalid >= this.options.clearConfidence)
      return super.observe("placing", values.mouth_invalid, now, context, enabled);
    // Either placement makes Grandma speak, so the two confidence scores can be added.
    return super.observe(
      "door_removed",
      Math.min(1, values.mouth_on_grandma + values.mouth_on_man),
      now,
      context,
      enabled
    );
  }
}
const FRIEND_LABELS = ["friend_idle", "friend_near_girls", "friend_invalid"];
const X_LABELS = ["x_idle", "x_to_bandage", "x_on_monster", "x_invalid"];
function predictionValues(predictions, labels) {
  if (!Array.isArray(predictions) || predictions.length !== labels.length) return null;
  const values = Object.fromEntries(predictions.map(p => [String(p.className).trim().toLowerCase(), p.probability]));
  if (labels.some(label => !Number.isFinite(values[label]) || values[label] < 0 || values[label] > 1) ||
      Math.abs(labels.reduce((sum, label) => sum + values[label], 0) - 1) > .02) return null;
  return values;
}
class FriendGate extends DoorGate {
  observePredictions(predictions, now, context, enabled = true) {
    const values = predictionValues(predictions, FRIEND_LABELS);
    if (!values) return super.observe("invalid", NaN, now, context, enabled);
    if (values.friend_idle >= Math.min(this.options.confidence, this.options.clearConfidence))
      return super.observe("door_present", values.friend_idle, now, context, enabled);
    if (values.friend_invalid >= this.options.clearConfidence)
      return super.observe("placing", values.friend_invalid, now, context, enabled);
    return super.observe("door_removed", values.friend_near_girls, now, context, enabled);
  }
}
class XGate extends DoorGate {
  reset() {
    super.reset();
    this.candidateTarget = null;
    this.branch = null;
  }
  observePredictions(predictions, now, context, enabled = true) {
    this.sync(context, enabled);
    if (!enabled || !Number.isFinite(now) || this.fired) return false;
    if (this.last !== null && (
        now < this.last || now - this.last > this.options.maxGapMs))
      this.reset();
    const values = predictionValues(predictions, X_LABELS);
    if (!values) {
      this.candidateTarget = null;
      return super.observe("invalid", NaN, now, context, enabled);
    }
    if (values.x_idle >= Math.min(this.options.confidence, this.options.clearConfidence)) {
      this.candidateTarget = null;
      return super.observe("door_present", values.x_idle, now, context, enabled);
    }
    if (values.x_invalid >= this.options.clearConfidence) {
      this.candidateTarget = null;
      return super.observe("placing", values.x_invalid, now, context, enabled);
    }
    const score = Math.max(values.x_to_bandage, values.x_on_monster);
    const target = score >= this.options.removalConfidence ? (values.x_to_bandage > values.x_on_monster ? "bandage" : "monster") : null;
    // Clear the votes when the X switches targets. Each ending needs its own evidence.
    if (target && target !== this.candidateTarget) {
      this.removalWindow = [];
      this.candidateTarget = target;
    }
    const fired = super.observe("door_removed", score, now, context, enabled);
    if (fired) {
      this.branch = target;
      return target;
    }
    return false;
  }
}
