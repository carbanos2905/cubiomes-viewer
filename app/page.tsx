'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Search, Sparkles, Mountain, Home as HomeIcon, TreePine, Compass } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type BiomeData = {
  name: string;
  type: string;
  temperature: string;
  rainfall: string;
};

type StructureData = {
  name: string;
  coordinates: string;
  distance: string;
};

type SeedAnalysis = {
  seed: string;
  version: string;
  spawnPoint: { x: number; y: number; z: number };
  biomes: BiomeData[];
  structures: StructureData[];
  features: string[];
};

export default function Home() {
  const [seed, setSeed] = useState('');
  const [version, setVersion] = useState('1.21');
  const [analysis, setAnalysis] = useState<SeedAnalysis | null>(null);
  const [loading, setLoading] = useState(false);

  const analyzeSeed = () => {
    setLoading(true);
    
    // Simulate analysis with mock data
    setTimeout(() => {
      const mockAnalysis: SeedAnalysis = {
        seed: seed || '12345',
        version,
        spawnPoint: { x: 128, y: 64, z: -256 },
        biomes: [
          { name: 'Plains', type: 'Overworld', temperature: 'Temperate', rainfall: 'Medium' },
          { name: 'Forest', type: 'Overworld', temperature: 'Temperate', rainfall: 'High' },
          { name: 'Desert', type: 'Overworld', temperature: 'Hot', rainfall: 'None' },
          { name: 'Taiga', type: 'Overworld', temperature: 'Cold', rainfall: 'Medium' },
          { name: 'Swamp', type: 'Overworld', temperature: 'Temperate', rainfall: 'Very High' },
        ],
        structures: [
          { name: 'Village', coordinates: '(245, 64, -128)', distance: '180 blocks' },
          { name: 'Desert Temple', coordinates: '(-512, 65, 384)', distance: '640 blocks' },
          { name: 'Stronghold', coordinates: '(1280, -32, 896)', distance: '1550 blocks' },
          { name: 'Ocean Monument', coordinates: '(-896, 60, -1024)', distance: '1390 blocks' },
        ],
        features: [
          'Quad Hut nearby',
          'Multiple biomes at spawn',
          'Close village',
          'Good cave systems',
          'Lush caves present',
        ],
      };
      
      setAnalysis(mockAnalysis);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Compass className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground font-mono">Seed Analyzer</h1>
                <p className="text-xs text-muted-foreground">Minecraft World Generation Tool</p>
              </div>
            </div>
            <Badge variant="outline" className="hidden sm:flex font-mono">
              v2.0.0
            </Badge>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 sm:py-20 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-mono">
              <Sparkles className="w-4 h-4" />
              <span>Powered by Cubiomes</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Analyze Your<br />
              <span className="text-primary">Minecraft Seeds</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Discover biomes, locate structures, and explore world generation features. Compatible with Minecraft Java Edition up to 1.21.
            </p>
          </div>
        </div>
      </section>

      {/* Analyzer Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-mono">
                <Search className="w-5 h-5" />
                Enter Seed
              </CardTitle>
              <CardDescription>
                Input a Minecraft seed to analyze its world generation properties
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    type="text"
                    placeholder="Enter seed (e.g., 12345 or leave empty for random)"
                    value={seed}
                    onChange={(e) => setSeed(e.target.value)}
                    className="font-mono h-12 bg-background"
                  />
                </div>
                <Select value={version} onValueChange={setVersion}>
                  <SelectTrigger className="w-full sm:w-40 h-12 bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1.21">1.21</SelectItem>
                    <SelectItem value="1.20">1.20</SelectItem>
                    <SelectItem value="1.19">1.19</SelectItem>
                    <SelectItem value="1.18">1.18</SelectItem>
                    <SelectItem value="1.17">1.17</SelectItem>
                  </SelectContent>
                </Select>
                <Button 
                  onClick={analyzeSeed}
                  disabled={loading}
                  className="h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-mono"
                >
                  {loading ? 'Analyzing...' : 'Analyze'}
                </Button>
              </div>

              {/* Results */}
              {analysis && (
                <div className="space-y-6 pt-6 border-t border-border">
                  {/* Seed Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Card className="bg-background border-border">
                      <CardContent className="pt-6">
                        <div className="text-sm text-muted-foreground mb-1">Seed</div>
                        <div className="text-2xl font-bold font-mono text-primary">{analysis.seed}</div>
                      </CardContent>
                    </Card>
                    <Card className="bg-background border-border">
                      <CardContent className="pt-6">
                        <div className="text-sm text-muted-foreground mb-1">Version</div>
                        <div className="text-2xl font-bold font-mono">{analysis.version}</div>
                      </CardContent>
                    </Card>
                    <Card className="bg-background border-border">
                      <CardContent className="pt-6">
                        <div className="text-sm text-muted-foreground mb-1">Spawn Point</div>
                        <div className="text-lg font-mono">
                          {analysis.spawnPoint.x}, {analysis.spawnPoint.y}, {analysis.spawnPoint.z}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Tabs */}
                  <Tabs defaultValue="biomes" className="w-full">
                    <TabsList className="grid w-full grid-cols-3 bg-background">
                      <TabsTrigger value="biomes" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                        <Mountain className="w-4 h-4 mr-2" />
                        Biomes
                      </TabsTrigger>
                      <TabsTrigger value="structures" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                        <HomeIcon className="w-4 h-4 mr-2" />
                        Structures
                      </TabsTrigger>
                      <TabsTrigger value="features" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                        <TreePine className="w-4 h-4 mr-2" />
                        Features
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="biomes" className="space-y-3 mt-6">
                      {analysis.biomes.map((biome, idx) => (
                        <Card key={idx} className="bg-background border-border">
                          <CardContent className="pt-6">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="font-semibold text-foreground mb-2">{biome.name}</h4>
                                <div className="flex flex-wrap gap-2">
                                  <Badge variant="secondary" className="text-xs">{biome.type}</Badge>
                                  <Badge variant="outline" className="text-xs">Temp: {biome.temperature}</Badge>
                                  <Badge variant="outline" className="text-xs">Rain: {biome.rainfall}</Badge>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </TabsContent>

                    <TabsContent value="structures" className="space-y-3 mt-6">
                      {analysis.structures.map((structure, idx) => (
                        <Card key={idx} className="bg-background border-border">
                          <CardContent className="pt-6">
                            <div className="flex items-start justify-between flex-col sm:flex-row gap-2">
                              <div>
                                <h4 className="font-semibold text-foreground mb-1">{structure.name}</h4>
                                <p className="text-sm text-muted-foreground font-mono">{structure.coordinates}</p>
                              </div>
                              <Badge className="bg-primary/10 text-primary border-primary/20 whitespace-nowrap">
                                {structure.distance}
                              </Badge>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </TabsContent>

                    <TabsContent value="features" className="mt-6">
                      <Card className="bg-background border-border">
                        <CardContent className="pt-6">
                          <ul className="space-y-3">
                            {analysis.features.map((feature, idx) => (
                              <li key={idx} className="flex items-start gap-3">
                                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                                <span className="text-foreground leading-relaxed">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  </Tabs>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>Built with Cubiomes & Next.js</p>
            <p className="font-mono">NOT AFFILIATED WITH MOJANG OR MICROSOFT</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
