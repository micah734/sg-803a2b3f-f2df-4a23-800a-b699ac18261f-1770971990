import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Cloud, 
  CheckCircle2, 
  XCircle, 
  RefreshCw,
  HardDrive,
  Upload,
  Download,
  Settings
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface CloudProvider {
  id: string;
  name: string;
  icon: React.ReactNode;
  connected: boolean;
  syncStatus: "synced" | "syncing" | "error";
  lastSync?: Date;
  storageUsed?: number;
  storageTotal?: number;
}

export function CloudStoragePanel() {
  const [providers, setProviders] = useState<CloudProvider[]>([
    {
      id: "icloud",
      name: "iCloud Drive",
      icon: <Cloud className="w-5 h-5" />,
      connected: false,
      syncStatus: "synced"
    },
    {
      id: "gdrive",
      name: "Google Drive",
      icon: <Cloud className="w-5 h-5" />,
      connected: true,
      syncStatus: "synced",
      lastSync: new Date(),
      storageUsed: 2.4,
      storageTotal: 15
    },
    {
      id: "onedrive",
      name: "OneDrive",
      icon: <Cloud className="w-5 h-5" />,
      connected: false,
      syncStatus: "synced"
    }
  ]);

  const [localStorage, setLocalStorage] = useState({
    used: 156,
    total: 500
  });

  const handleConnect = (providerId: string) => {
    // In real implementation, this would trigger OAuth flow
    setProviders(providers.map(p => 
      p.id === providerId ? { ...p, connected: true, lastSync: new Date() } : p
    ));
  };

  const handleDisconnect = (providerId: string) => {
    setProviders(providers.map(p => 
      p.id === providerId ? { ...p, connected: false } : p
    ));
  };

  const handleSync = (providerId: string) => {
    setProviders(providers.map(p => 
      p.id === providerId ? { ...p, syncStatus: "syncing" as const } : p
    ));
    
    setTimeout(() => {
      setProviders(providers.map(p => 
        p.id === providerId ? { ...p, syncStatus: "synced" as const, lastSync: new Date() } : p
      ));
    }, 2000);
  };

  const formatBytes = (gb: number) => `${gb.toFixed(1)} GB`;
  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm">
          <Cloud className="w-4 h-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Cloud Storage & Sync</DialogTitle>
          <DialogDescription>
            Connect your cloud storage providers to sync notes across devices
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="cloud" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="cloud">Cloud Providers</TabsTrigger>
            <TabsTrigger value="local">Local Storage</TabsTrigger>
          </TabsList>

          <TabsContent value="cloud" className="space-y-4">
            <ScrollArea className="h-[400px] pr-4">
              {providers.map(provider => (
                <Card key={provider.id} className="p-4 mb-3">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      {provider.icon}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold">{provider.name}</h3>
                        {provider.connected ? (
                          <Badge variant="default" className="text-xs">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            Connected
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="text-xs">
                            Not Connected
                          </Badge>
                        )}
                      </div>

                      {provider.connected && (
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            {provider.syncStatus === "synced" && (
                              <>
                                <CheckCircle2 className="w-4 h-4 text-green-500" />
                                <span>Synced {formatDate(provider.lastSync!)}</span>
                              </>
                            )}
                            {provider.syncStatus === "syncing" && (
                              <>
                                <RefreshCw className="w-4 h-4 animate-spin text-blue-500" />
                                <span>Syncing...</span>
                              </>
                            )}
                            {provider.syncStatus === "error" && (
                              <>
                                <XCircle className="w-4 h-4 text-destructive" />
                                <span>Sync failed</span>
                              </>
                            )}
                          </div>
                          {provider.storageUsed && provider.storageTotal && (
                            <div>
                              <div className="flex justify-between text-xs mb-1">
                                <span>{formatBytes(provider.storageUsed)} used</span>
                                <span>{formatBytes(provider.storageTotal)} total</span>
                              </div>
                              <div className="w-full bg-secondary rounded-full h-2">
                                <div 
                                  className="bg-primary h-2 rounded-full transition-all"
                                  style={{ width: `${(provider.storageUsed / provider.storageTotal) * 100}%` }}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      {provider.connected ? (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleSync(provider.id)}
                            disabled={provider.syncStatus === "syncing"}
                          >
                            <RefreshCw className={`w-4 h-4 ${provider.syncStatus === "syncing" ? "animate-spin" : ""}`} />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDisconnect(provider.id)}
                          >
                            Disconnect
                          </Button>
                        </>
                      ) : (
                        <Button
                          size="sm"
                          onClick={() => handleConnect(provider.id)}
                        >
                          Connect
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </ScrollArea>

            <Card className="p-4 bg-accent/10">
              <div className="flex items-start gap-3">
                <Cloud className="w-5 h-5 text-accent mt-0.5" />
                <div className="space-y-1 text-sm">
                  <p className="font-medium">Automatic Sync</p>
                  <p className="text-muted-foreground">
                    Notes are automatically synced to your connected cloud storage when you make changes. 
                    You can also manually sync using the refresh button.
                  </p>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="local" className="space-y-4">
            <Card className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <HardDrive className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Local Storage</h3>
                  <p className="text-sm text-muted-foreground">
                    Browser storage for offline access
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>{localStorage.used} MB used</span>
                    <span>{localStorage.total} MB total</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-3">
                    <div 
                      className="bg-primary h-3 rounded-full transition-all"
                      style={{ width: `${(localStorage.used / localStorage.total) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button variant="outline" className="flex-1">
                    <Download className="w-4 h-4 mr-2" />
                    Export All Notes
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Upload className="w-4 h-4 mr-2" />
                    Import Notes
                  </Button>
                </div>

                <Card className="p-4 bg-accent/10 border-accent/20">
                  <div className="flex items-start gap-3">
                    <Settings className="w-5 h-5 text-accent mt-0.5" />
                    <div className="space-y-1 text-sm">
                      <p className="font-medium">Data Management</p>
                      <p className="text-muted-foreground">
                        Local storage is used for offline access and faster loading. 
                        Data is automatically synced with your connected cloud storage.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}