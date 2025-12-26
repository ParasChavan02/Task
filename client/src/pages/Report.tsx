import { useReport } from "@/hooks/use-report";
import { ScoreRadarChart } from "@/components/ScoreRadarChart";
import { SkillProgressBar } from "@/components/SkillProgressBar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, GraduationCap, Quote, BarChart3, Award } from "lucide-react";

export default function Report() {
  const { data: report, isLoading, error } = useReport();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-12 h-12 text-primary animate-spin" />
          <p className="text-muted-foreground font-medium animate-pulse">Generating Assessment...</p>
        </div>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="max-w-md w-full border-destructive/20 shadow-lg">
          <CardHeader>
            <CardTitle className="text-destructive">Error Loading Report</CardTitle>
            <CardDescription>
              We couldn't retrieve your assessment results at this time.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  // Transform data for charts
  const radarData = [
    { subject: 'Pronunciation', A: report.pronunciation, fullMark: 9 },
    { subject: 'Fluency', A: report.fluency, fullMark: 9 },
    { subject: 'Vocabulary', A: report.vocabulary, fullMark: 9 },
    { subject: 'Grammar', A: report.grammar, fullMark: 9 },
  ];

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      {/* Header Band */}
      <div className="bg-white border-b border-border/60 sticky top-0 z-10 backdrop-blur-sm bg-white/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary/10 rounded-lg">
              <GraduationCap className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-xl font-bold text-foreground font-display tracking-tight">
              Speaking Assessment
            </h1>
          </div>
          <span className="text-sm font-medium text-muted-foreground hidden sm:block">
            Student Report ID: #88241
          </span>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Hero Score Card */}
        <section className="animate-in-up">
          <Card className="border-none shadow-xl shadow-indigo-100 bg-gradient-to-br from-primary via-primary to-indigo-600 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 p-32 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
            <CardContent className="p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-8 relative z-0">
              <div className="space-y-2 text-center sm:text-left">
                <h2 className="text-2xl sm:text-3xl font-bold font-display text-white">Overall Band Score</h2>
                <p className="text-primary-foreground/80 max-w-md">
                  Based on standard CEFR speaking criteria evaluating pronunciation, fluency, vocabulary, and grammar.
                </p>
              </div>
              
              <div className="relative group">
                <div className="absolute inset-0 bg-white/20 blur-xl rounded-full group-hover:bg-white/30 transition-all duration-500" />
                <div className="relative w-32 h-32 sm:w-40 sm:h-40 bg-white rounded-full flex items-center justify-center shadow-2xl ring-4 ring-white/20">
                  <div className="text-center">
                    <span className="block text-4xl sm:text-5xl font-black text-primary tracking-tighter font-display">
                      {report.overallScore}
                    </span>
                    <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">out of 9</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Detailed Skill Breakdown */}
          <section className="lg:col-span-7 space-y-6 animate-in-up delay-100">
            <Card className="h-full border border-slate-100 shadow-lg shadow-slate-100/50">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2 mb-1">
                  <BarChart3 className="w-5 h-5 text-primary/70" />
                  <span className="text-sm font-semibold text-primary/70 uppercase tracking-wider">Performance Analytics</span>
                </div>
                <CardTitle className="text-2xl font-display">Skill Breakdown</CardTitle>
                <CardDescription>Detailed analysis of your speaking components.</CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-8 pt-6">
                <SkillProgressBar 
                  label="Pronunciation" 
                  score={report.pronunciation} 
                  delay={0}
                />
                <SkillProgressBar 
                  label="Fluency & Coherence" 
                  score={report.fluency} 
                  delay={100}
                />
                <SkillProgressBar 
                  label="Lexical Resource" 
                  score={report.vocabulary} 
                  delay={200}
                />
                <SkillProgressBar 
                  label="Grammatical Range" 
                  score={report.grammar} 
                  delay={300}
                />
              </CardContent>
            </Card>
          </section>

          {/* Radar Chart Visual */}
          <section className="lg:col-span-5 animate-in-up delay-200">
            <Card className="h-full border border-slate-100 shadow-lg shadow-slate-100/50 flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-2 mb-1">
                  <Award className="w-5 h-5 text-primary/70" />
                  <span className="text-sm font-semibold text-primary/70 uppercase tracking-wider">Visual Summary</span>
                </div>
                <CardTitle className="text-2xl font-display">Skill Profile</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex items-center justify-center p-0 pb-6">
                <ScoreRadarChart data={radarData} />
              </CardContent>
            </Card>
          </section>
        </div>

        {/* Feedback Section */}
        <section className="animate-in-up delay-300">
          <Card className="border border-slate-100 shadow-lg shadow-slate-100/50 overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-100 p-6 flex items-start gap-4">
              <div className="bg-white p-2 rounded-full shadow-sm border border-slate-100">
                <Quote className="w-6 h-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl font-display mb-1">Examiner's Feedback</CardTitle>
                <CardDescription>Detailed observations and recommendations for improvement.</CardDescription>
              </div>
            </div>
            
            <CardContent className="p-8">
              <div className="prose prose-slate max-w-none prose-p:leading-relaxed prose-headings:font-display">
                <p className="text-lg text-foreground/80 font-medium leading-relaxed italic">
                  "{report.feedback}"
                </p>
                
                <div className="mt-8 pt-8 border-t border-slate-100 grid sm:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-bold text-foreground uppercase tracking-wide mb-3">Strongest Area</h4>
                    <p className="text-sm text-muted-foreground">
                      Your vocabulary usage shows sophistication and precision, allowing you to discuss complex topics with clarity.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground uppercase tracking-wide mb-3">Area for Improvement</h4>
                    <p className="text-sm text-muted-foreground">
                      Focus on intonation patterns to sound more natural. Pausing slightly more often would improve coherence.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

      </main>
    </div>
  );
}
