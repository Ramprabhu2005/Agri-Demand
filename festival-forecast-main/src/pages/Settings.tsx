import { useState } from "react";
import { motion } from "framer-motion";
import { Settings as SettingsIcon, User, Bell, Shield, Database, Palette, Globe, Save, RotateCcw, Download, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";

interface UserSettings {
  name: string;
  email: string;
  phone: string;
  organization: string;
  role: string;
  timezone: string;
  language: string;
}

interface NotificationSettings {
  emailNotifications: boolean;
  pushNotifications: boolean;
  smsNotifications: boolean;
  forecastAlerts: boolean;
  modelTrainingAlerts: boolean;
  dataUploadAlerts: boolean;
  weeklyReports: boolean;
  monthlyReports: boolean;
}

interface SystemSettings {
  defaultModelType: string;
  autoRetraining: boolean;
  retrainingInterval: number;
  dataRetentionPeriod: number;
  maxFileSize: number;
  apiRateLimit: number;
  enableDebugMode: boolean;
  enableBetaFeatures: boolean;
}

interface AppearanceSettings {
  theme: string;
  fontSize: number;
  compactMode: boolean;
  showAnimations: boolean;
  colorScheme: string;
}

const Settings = () => {
  const [userSettings, setUserSettings] = useState<UserSettings>({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+91-98765-43210",
    organization: "Tamil Nadu Agriculture Dept",
    role: "Data Analyst",
    timezone: "Asia/Kolkata",
    language: "English"
  });

  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    forecastAlerts: true,
    modelTrainingAlerts: true,
    dataUploadAlerts: false,
    weeklyReports: true,
    monthlyReports: true
  });

  const [systemSettings, setSystemSettings] = useState<SystemSettings>({
    defaultModelType: "lstm",
    autoRetraining: true,
    retrainingInterval: 7,
    dataRetentionPeriod: 365,
    maxFileSize: 10,
    apiRateLimit: 1000,
    enableDebugMode: false,
    enableBetaFeatures: false
  });

  const [appearanceSettings, setAppearanceSettings] = useState<AppearanceSettings>({
    theme: "light",
    fontSize: 16,
    compactMode: false,
    showAnimations: true,
    colorScheme: "blue"
  });

  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  const handleUserSettingsChange = (field: keyof UserSettings, value: string) => {
    setUserSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleNotificationSettingsChange = (field: keyof NotificationSettings, value: boolean) => {
    setNotificationSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleSystemSettingsChange = (field: keyof SystemSettings, value: any) => {
    setSystemSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleAppearanceSettingsChange = (field: keyof AppearanceSettings, value: any) => {
    setAppearanceSettings(prev => ({ ...prev, [field]: value }));
  };

  const saveSettings = async () => {
    setSaveStatus('saving');
    // Simulate API call
    setTimeout(() => {
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 1000);
  };

  const resetSettings = () => {
    // Reset to default values
    setUserSettings({
      name: "John Doe",
      email: "john.doe@example.com",
      phone: "+91-98765-43210",
      organization: "Tamil Nadu Agriculture Dept",
      role: "Data Analyst",
      timezone: "Asia/Kolkata",
      language: "English"
    });
    setSaveStatus('idle');
  };

  const exportSettings = () => {
    const settings = {
      user: userSettings,
      notifications: notificationSettings,
      system: systemSettings,
      appearance: appearanceSettings
    };
    console.log('Exporting settings:', settings);
  };

  const importSettings = () => {
    console.log('Import settings functionality');
  };

  const timezones = [
    "Asia/Kolkata",
    "Asia/Mumbai",
    "Asia/Delhi",
    "UTC",
    "America/New_York",
    "Europe/London"
  ];

  const languages = [
    "English",
    "Tamil",
    "Hindi",
    "Spanish",
    "French"
  ];

  const modelTypes = [
    { value: "lstm", label: "LSTM Neural Network" },
    { value: "gru", label: "GRU Neural Network" },
    { value: "randomforest", label: "Random Forest" },
    { value: "xgboost", label: "XGBoost" }
  ];

  const themes = [
    { value: "light", label: "Light" },
    { value: "dark", label: "Dark" },
    { value: "system", label: "System" }
  ];

  const colorSchemes = [
    { value: "blue", label: "Blue" },
    { value: "green", label: "Green" },
    { value: "purple", label: "Purple" },
    { value: "orange", label: "Orange" }
  ];

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account preferences and system configurations
        </p>
      </motion.div>

      {/* Save Status Alert */}
      {saveStatus === 'saved' && (
        <Alert>
          <AlertDescription>
            Settings saved successfully!
          </AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="data">Data Management</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                User Profile
              </CardTitle>
              <CardDescription>
                Update your personal information and preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={userSettings.name}
                    onChange={(e) => handleUserSettingsChange('name', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={userSettings.email}
                    onChange={(e) => handleUserSettingsChange('email', e.target.value)}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={userSettings.phone}
                    onChange={(e) => handleUserSettingsChange('phone', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="organization">Organization</Label>
                  <Input
                    id="organization"
                    value={userSettings.organization}
                    onChange={(e) => handleUserSettingsChange('organization', e.target.value)}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Select value={userSettings.role} onValueChange={(value) => handleUserSettingsChange('role', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Data Analyst">Data Analyst</SelectItem>
                      <SelectItem value="Researcher">Researcher</SelectItem>
                      <SelectItem value="Manager">Manager</SelectItem>
                      <SelectItem value="Administrator">Administrator</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select value={userSettings.timezone} onValueChange={(value) => handleUserSettingsChange('timezone', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {timezones.map(tz => (
                        <SelectItem key={tz} value={tz}>{tz}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="language">Language</Label>
                  <Select value={userSettings.language} onValueChange={(value) => handleUserSettingsChange('language', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {languages.map(lang => (
                        <SelectItem key={lang} value={lang}>{lang}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Preferences
              </CardTitle>
              <CardDescription>
                Configure how and when you receive notifications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium">Notification Channels</h4>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="email-notifications">Email Notifications</Label>
                    <Switch
                      id="email-notifications"
                      checked={notificationSettings.emailNotifications}
                      onCheckedChange={(checked) => handleNotificationSettingsChange('emailNotifications', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="push-notifications">Push Notifications</Label>
                    <Switch
                      id="push-notifications"
                      checked={notificationSettings.pushNotifications}
                      onCheckedChange={(checked) => handleNotificationSettingsChange('pushNotifications', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="sms-notifications">SMS Notifications</Label>
                    <Switch
                      id="sms-notifications"
                      checked={notificationSettings.smsNotifications}
                      onCheckedChange={(checked) => handleNotificationSettingsChange('smsNotifications', checked)}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Alert Types</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="forecast-alerts">Forecast Alerts</Label>
                    <Switch
                      id="forecast-alerts"
                      checked={notificationSettings.forecastAlerts}
                      onCheckedChange={(checked) => handleNotificationSettingsChange('forecastAlerts', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="training-alerts">Model Training Alerts</Label>
                    <Switch
                      id="training-alerts"
                      checked={notificationSettings.modelTrainingAlerts}
                      onCheckedChange={(checked) => handleNotificationSettingsChange('modelTrainingAlerts', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="upload-alerts">Data Upload Alerts</Label>
                    <Switch
                      id="upload-alerts"
                      checked={notificationSettings.dataUploadAlerts}
                      onCheckedChange={(checked) => handleNotificationSettingsChange('dataUploadAlerts', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="weekly-reports">Weekly Reports</Label>
                    <Switch
                      id="weekly-reports"
                      checked={notificationSettings.weeklyReports}
                      onCheckedChange={(checked) => handleNotificationSettingsChange('weeklyReports', checked)}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                System Configuration
              </CardTitle>
              <CardDescription>
                Configure system-wide settings and model preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="default-model">Default Model Type</Label>
                  <Select value={systemSettings.defaultModelType} onValueChange={(value) => handleSystemSettingsChange('defaultModelType', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {modelTypes.map(model => (
                        <SelectItem key={model.value} value={model.value}>{model.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="max-file-size">Max File Size (MB)</Label>
                  <Input
                    id="max-file-size"
                    type="number"
                    value={systemSettings.maxFileSize}
                    onChange={(e) => handleSystemSettingsChange('maxFileSize', parseInt(e.target.value))}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="auto-retraining">Automatic Model Retraining</Label>
                    <p className="text-sm text-muted-foreground">Automatically retrain models with new data</p>
                  </div>
                  <Switch
                    id="auto-retraining"
                    checked={systemSettings.autoRetraining}
                    onCheckedChange={(checked) => handleSystemSettingsChange('autoRetraining', checked)}
                  />
                </div>

                {systemSettings.autoRetraining && (
                  <div className="space-y-2">
                    <Label htmlFor="retraining-interval">Retraining Interval (days): {systemSettings.retrainingInterval}</Label>
                    <Slider
                      value={[systemSettings.retrainingInterval]}
                      onValueChange={([value]) => handleSystemSettingsChange('retrainingInterval', value)}
                      max={30}
                      min={1}
                      step={1}
                      className="w-full"
                    />
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="debug-mode">Debug Mode</Label>
                    <p className="text-sm text-muted-foreground">Enable detailed logging and debugging features</p>
                  </div>
                  <Switch
                    id="debug-mode"
                    checked={systemSettings.enableDebugMode}
                    onCheckedChange={(checked) => handleSystemSettingsChange('enableDebugMode', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="beta-features">Beta Features</Label>
                    <p className="text-sm text-muted-foreground">Access experimental features and improvements</p>
                  </div>
                  <Switch
                    id="beta-features"
                    checked={systemSettings.enableBetaFeatures}
                    onCheckedChange={(checked) => handleSystemSettingsChange('enableBetaFeatures', checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Appearance Settings
              </CardTitle>
              <CardDescription>
                Customize the look and feel of your dashboard
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="theme">Theme</Label>
                  <Select value={appearanceSettings.theme} onValueChange={(value) => handleAppearanceSettingsChange('theme', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {themes.map(theme => (
                        <SelectItem key={theme.value} value={theme.value}>{theme.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="color-scheme">Color Scheme</Label>
                  <Select value={appearanceSettings.colorScheme} onValueChange={(value) => handleAppearanceSettingsChange('colorScheme', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {colorSchemes.map(scheme => (
                        <SelectItem key={scheme.value} value={scheme.value}>{scheme.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="font-size">Font Size: {appearanceSettings.fontSize}px</Label>
                <Slider
                  value={[appearanceSettings.fontSize]}
                  onValueChange={([value]) => handleAppearanceSettingsChange('fontSize', value)}
                  max={20}
                  min={12}
                  step={1}
                  className="w-full"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="compact-mode">Compact Mode</Label>
                    <p className="text-sm text-muted-foreground">Reduce spacing and padding for more content</p>
                  </div>
                  <Switch
                    id="compact-mode"
                    checked={appearanceSettings.compactMode}
                    onCheckedChange={(checked) => handleAppearanceSettingsChange('compactMode', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="show-animations">Show Animations</Label>
                    <p className="text-sm text-muted-foreground">Enable interface animations and transitions</p>
                  </div>
                  <Switch
                    id="show-animations"
                    checked={appearanceSettings.showAnimations}
                    onCheckedChange={(checked) => handleAppearanceSettingsChange('showAnimations', checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="data">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Data Management
              </CardTitle>
              <CardDescription>
                Manage your data retention, backup, and export settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="data-retention">Data Retention Period (days)</Label>
                <Input
                  id="data-retention"
                  type="number"
                  value={systemSettings.dataRetentionPeriod}
                  onChange={(e) => handleSystemSettingsChange('dataRetentionPeriod', parseInt(e.target.value))}
                />
                <p className="text-sm text-muted-foreground">
                  Data older than this period will be automatically deleted
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Data Operations</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <Button variant="outline" onClick={exportSettings}>
                    <Download className="h-4 w-4 mr-2" />
                    Export All Data
                  </Button>
                  <Button variant="outline" onClick={importSettings}>
                    <Upload className="h-4 w-4 mr-2" />
                    Import Data
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Danger Zone</h4>
                <Alert variant="destructive">
                  <AlertDescription>
                    <strong>Warning:</strong> Deleting data is irreversible. Please backup your data before performing any destructive operations.
                  </AlertDescription>
                </Alert>
                <div className="grid md:grid-cols-2 gap-4">
                  <Button variant="destructive" size="sm">
                    Clear All Forecast Data
                  </Button>
                  <Button variant="destructive" size="sm">
                    Reset All Settings
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <div className="flex justify-between items-center">
        <div className="flex gap-2">
          <Button variant="outline" onClick={resetSettings}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset to Default
          </Button>
          <Button variant="outline" onClick={exportSettings}>
            <Download className="h-4 w-4 mr-2" />
            Export Settings
          </Button>
        </div>
        <Button onClick={saveSettings} disabled={saveStatus === 'saving'}>
          {saveStatus === 'saving' ? (
            "Saving..."
          ) : (
            <>
              <Save className="h-4 w-4 mr-2" />
              Save Settings
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

export default Settings;
