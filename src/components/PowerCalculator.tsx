import { useState } from "react";
import { Calculator, Flame, Gauge, Zap } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function PowerCalculator() {
  // Heat Rate <-> Efficiency
  const [heatRateKcal, setHeatRateKcal] = useState("2400");
  const parsedHr = parseFloat(heatRateKcal);
  const efficiencyFromHr =
    Number.isFinite(parsedHr) && parsedHr > 0 ? (860 / parsedHr) * 100 : null;
  const heatRateKj =
    Number.isFinite(parsedHr) && parsedHr > 0 ? parsedHr * 4.184 : null;

  // Power Converter
  const [kwValue, setKwValue] = useState("1000");
  const parsedKw = parseFloat(kwValue);
  const mwValue = Number.isFinite(parsedKw) ? parsedKw / 1000 : null;
  const hpValue = Number.isFinite(parsedKw) ? parsedKw * 1.34102 : null;

  // Direct Boiler Efficiency
  const [steamFlow, setSteamFlow] = useState("10"); // t/h
  const [enthalpyDiff, setEnthalpyDiff] = useState("2500"); // kJ/kg (H - h)
  const [fuelFlow, setFuelFlow] = useState("1.5"); // t/h
  const [gcv, setGcv] = useState("20000"); // kJ/kg

  const ms = parseFloat(steamFlow);
  const dh = parseFloat(enthalpyDiff);
  const mf = parseFloat(fuelFlow);
  const fuelGcv = parseFloat(gcv);
  const boilerEff =
    Number.isFinite(ms) &&
    Number.isFinite(dh) &&
    Number.isFinite(mf) &&
    Number.isFinite(fuelGcv) &&
    ms >= 0 &&
    dh >= 0 &&
    mf > 0 &&
    fuelGcv > 0
      ? ((ms * dh) / (mf * fuelGcv)) * 100
      : null;

  return (
    <div className="rounded-2xl border border-primary/20 bg-card p-6 card-shadow sm:p-8">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
              Quick Plant Engineering Calculator
            </h3>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Instant thermal cycle, unit conversion, and boiler efficiency checks
            </p>
          </div>
        </div>
        <span className="inline-flex w-fit items-center rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-[11px] font-medium text-primary">
          Live Tool
        </span>
      </div>

      <Tabs defaultValue="heat-rate" className="w-full">
        <TabsList className="mb-6 grid w-full grid-cols-3">
          <TabsTrigger value="heat-rate" className="gap-1.5 text-xs sm:text-sm">
            <Gauge className="h-3.5 w-3.5" />
            <span>Heat Rate</span>
          </TabsTrigger>
          <TabsTrigger value="converter" className="gap-1.5 text-xs sm:text-sm">
            <Zap className="h-3.5 w-3.5" />
            <span>Converter</span>
          </TabsTrigger>
          <TabsTrigger value="boiler" className="gap-1.5 text-xs sm:text-sm">
            <Flame className="h-3.5 w-3.5" />
            <span>Boiler Eff.</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="heat-rate" className="space-y-4">
          <div className="max-w-sm space-y-2">
            <Label htmlFor="heat-rate-input">Heat Rate (kcal/kWh)</Label>
            <Input
              id="heat-rate-input"
              type="number"
              min="1"
              value={heatRateKcal}
              onChange={(e) => setHeatRateKcal(e.target.value)}
              placeholder="e.g. 2400"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Thermal Efficiency (η)
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-primary">
                {efficiencyFromHr !== null
                  ? `${efficiencyFromHr.toFixed(2)}%`
                  : "—"}
              </p>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                η = (860 / HR) × 100
              </p>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Equivalent Heat Rate
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-foreground">
                {heatRateKj !== null ? `${heatRateKj.toFixed(0)} kJ/kWh` : "—"}
              </p>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                1 kcal = 4.184 kJ
              </p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="converter" className="space-y-4">
          <div className="max-w-sm space-y-2">
            <Label htmlFor="kw-input">Power (kW)</Label>
            <Input
              id="kw-input"
              type="number"
              value={kwValue}
              onChange={(e) => setKwValue(e.target.value)}
              placeholder="e.g. 1000"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Megawatts (MW)
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-primary">
                {mwValue !== null ? `${mwValue.toFixed(3)} MW` : "—"}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Horsepower (Mechanical HP)
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-foreground">
                {hpValue !== null ? `${hpValue.toFixed(2)} HP` : "—"}
              </p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="boiler" className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor="steam-flow">Steam Flow (t/h)</Label>
              <Input
                id="steam-flow"
                type="number"
                min="0"
                step="0.1"
                value={steamFlow}
                onChange={(e) => setSteamFlow(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="enthalpy-diff">H − h (kJ/kg)</Label>
              <Input
                id="enthalpy-diff"
                type="number"
                min="0"
                value={enthalpyDiff}
                onChange={(e) => setEnthalpyDiff(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fuel-flow">Fuel Flow (t/h)</Label>
              <Input
                id="fuel-flow"
                type="number"
                min="0.01"
                step="0.1"
                value={fuelFlow}
                onChange={(e) => setFuelFlow(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fuel-gcv">Fuel GCV (kJ/kg)</Label>
              <Input
                id="fuel-gcv"
                type="number"
                min="1"
                value={gcv}
                onChange={(e) => setGcv(e.target.value)}
              />
            </div>
          </div>

          <div className="rounded-xl border border-border bg-muted/30 p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Direct Boiler Efficiency (η)
            </p>
            <div className="mt-1 flex flex-wrap items-baseline gap-3">
              <p className="font-mono text-2xl font-bold text-primary">
                {boilerEff !== null ? `${boilerEff.toFixed(2)}%` : "—"}
              </p>
              <span className="font-mono text-[11px] text-muted-foreground">
                η = [Steam × (H − h)] / [Fuel × GCV] × 100
              </span>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
