import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, Play, Pause, CheckCircle, AlertCircle, Settings, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface TrainingConfig {
  modelType: string;
  epochs: number;
  learningRate: number;
  batchSize: number;
  validationSplit: number;
  useFestivalFeatures: boolean;
  useWeatherFeatures: boolean;
}

interface TrainingStatus {
  status: 'idle' | 'training' | 'completed' | 'error';
  progress: number;
  epoch: number;
  totalEpochs: number;
  loss: number;
  accuracy: number;
  validationLoss: number;
  validationAccuracy: number;
  estimatedTimeRemaining: number;
  error?: string;
}

const TrainModel = () => {
  const [config, setConfig] = useState<TrainingConfig>({
    modelType: 'lstm',
    epochs: 100,
    learningRate: 0.001,
    batchSize: 32,
    validationSplit: 0.2,
    useFestivalFeatures: true,
    useWeatherFeatures: true
  });

  const [trainingStatus, setTrainingStatus] = useState<TrainingStatus>({
    status: 'idle',
    progress: 0,
    epoch: 0,
    totalEpochs: 100,
    loss: 0,
    accuracy: 0,
    validationLoss: 0,
    validationAccuracy: 0,
    estimatedTimeRemaining: 0
  });

  const [isTraining, setIsTraining] = useState(false);

  const startTraining = () => {
    setIsTraining(true);
    setTrainingStatus(prev => ({
      ...prev,
      status: 'training',
      progress: 0,
      epoch: 0,
      totalEpochs: config.epochs
    }));

    // Simulate training progress
    let currentEpoch = 0;
    const interval = setInterval(() => {
      currentEpoch++;
      const progress = (currentEpoch / config.epochs) * 100;
      
      setTrainingStatus(prev => ({
        ...prev,
        epoch: currentEpoch,
        progress,
        loss: Math.max(0.1, 2.5 - (currentEpoch / config.epochs) * 2),
        accuracy: Math.min(0.95, 0.3 + (currentEpoch / config.epochs) * 0.65),
        validationLoss: Math.max(0.15, 2.8 - (currentEpoch / config.epochs) * 2.2),
        validationAccuracy: Math.min(0.92, 0.25 + (currentEpoch / config.epochs) * 0.67),
        estimatedTimeRemaining: Math.max(0, ((config.epochs - currentEpoch) * 30))
      }));

      if (currentEpoch >= config.epochs) {
        clearInterval(interval);
        setTrainingStatus(prev => ({
          ...prev,
          status: 'completed',
          progress: 100
        }));
        setIsTraining(false);
      }
    }, 100);
  };

  const stopTraining = () => {
    setIsTraining(false);
    setTrainingStatus(prev => ({
      ...prev,
      status: 'idle'
    }));
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-3xl font-bold">Train Model</h1>
        <p className="text-muted-foreground">
          Configure and train your festival-based demand forecasting model
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Configuration Panel */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Model Configuration
              </CardTitle>
              <CardDescription>
                Configure training parameters for your model
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="model-type">Model Type</Label>
                <Select
                  value={config.modelType}
                  onValueChange={(value) => setConfig(prev => ({ ...prev, modelType: value }))}
                  disabled={isTraining}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lstm">LSTM Neural Network</SelectItem>
                    <SelectItem value="gru">GRU Neural Network</SelectItem>
                    <SelectItem value="randomforest">Random Forest</SelectItem>
                    <SelectItem value="xgboost">XGBoost</SelectItem>
                    <SelectItem value="arima">ARIMA</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="epochs">Epochs: {config.epochs}</Label>
                <Slider
                  value={[config.epochs]}
                  onValueChange={([value]) => setConfig(prev => ({ ...prev, epochs: value }))}
                  max={500}
                  min={10}
                  step={10}
                  disabled={isTraining}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="learning-rate">Learning Rate: {config.learningRate}</Label>
                <Slider
                  value={[config.learningRate]}
                  onValueChange={([value]) => setConfig(prev => ({ ...prev, learningRate: value }))}
                  max={0.01}
                  min={0.0001}
                  step={0.0001}
                  disabled={isTraining}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="batch-size">Batch Size: {config.batchSize}</Label>
                <Slider
                  value={[config.batchSize]}
                  onValueChange={([value]) => setConfig(prev => ({ ...prev, batchSize: value }))}
                  max={128}
                  min={8}
                  step={8}
                  disabled={isTraining}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="validation-split">Validation Split: {config.validationSplit}</Label>
                <Slider
                  value={[config.validationSplit]}
                  onValueChange={([value]) => setConfig(prev => ({ ...prev, validationSplit: value }))}
                  max={0.4}
                  min={0.1}
                  step={0.05}
                  disabled={isTraining}
                  className="w-full"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="festival-features">Use Festival Features</Label>
                  <Switch
                    id="festival-features"
                    checked={config.useFestivalFeatures}
                    onCheckedChange={(checked) => setConfig(prev => ({ ...prev, useFestivalFeatures: checked }))}
                    disabled={isTraining}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="weather-features">Use Weather Features</Label>
                  <Switch
                    id="weather-features"
                    checked={config.useWeatherFeatures}
                    onCheckedChange={(checked) => setConfig(prev => ({ ...prev, useWeatherFeatures: checked }))}
                    disabled={isTraining}
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button 
                  onClick={startTraining} 
                  disabled={isTraining}
                  className="flex-1"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start Training
                </Button>
                <Button 
                  variant="outline" 
                  onClick={stopTraining}
                  disabled={!isTraining}
                >
                  <Pause className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Training Progress */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Training Progress
              </CardTitle>
              <CardDescription>
                Monitor your model training in real-time
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {trainingStatus.status === 'idle' && (
                <div className="text-center py-8 text-muted-foreground">
                  <Brain className="mx-auto h-12 w-12 mb-4" />
                  <p>Configure your model and click "Start Training" to begin</p>
                </div>
              )}

              {trainingStatus.status === 'training' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Training Progress</span>
                    <span className="text-sm text-muted-foreground">
                      Epoch {trainingStatus.epoch} / {trainingStatus.totalEpochs}
                    </span>
                  </div>
                  <Progress value={trainingStatus.progress} className="h-2" />
                  <div className="text-sm text-muted-foreground">
                    ETA: {formatTime(trainingStatus.estimatedTimeRemaining)}
                  </div>
                </div>
              )}

              {trainingStatus.status === 'completed' && (
                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    Training completed successfully! Model accuracy: {(trainingStatus.accuracy * 100).toFixed(2)}%
                  </AlertDescription>
                </Alert>
              )}

              {trainingStatus.status === 'error' && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    {trainingStatus.error || 'Training failed. Please check your configuration and try again.'}
                  </AlertDescription>
                </Alert>
              )}

              {(trainingStatus.status === 'training' || trainingStatus.status === 'completed') && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {trainingStatus.loss.toFixed(4)}
                    </div>
                    <div className="text-sm text-muted-foreground">Training Loss</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {(trainingStatus.accuracy * 100).toFixed(2)}%
                    </div>
                    <div className="text-sm text-muted-foreground">Training Accuracy</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">
                      {trainingStatus.validationLoss.toFixed(4)}
                    </div>
                    <div className="text-sm text-muted-foreground">Validation Loss</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">
                      {(trainingStatus.validationAccuracy * 100).toFixed(2)}%
                    </div>
                    <div className="text-sm text-muted-foreground">Validation Accuracy</div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Model Performance Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Model Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center text-muted-foreground border rounded-lg">
                <div className="text-center">
                  <BarChart3 className="mx-auto h-12 w-12 mb-4" />
                  <p>Performance charts will appear during training</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TrainModel;
