/* eslint-disable  @typescript-eslint/no-explicit-any */

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { TabsContent } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

interface ProgramSelectionProps {
  formData: {
    firstYearProgram: string;
    secondYearProgram: string;
    programmeName: string;
    programmeCode: string;
    preferredShift: string;
    registrationNumber: string;
    registrationDate: string;
    rollNumber: string;
    rank: string;
  };
  handleFormDataChange: (field: string, value: any) => void;
  nextTab: () => void;
}

const ProgramSelection: React.FC<ProgramSelectionProps> = ({
  formData,
  handleFormDataChange,
  nextTab
}) => {
  const [firstYearSelections, setFirstYearSelections] = useState<string[]>([]);
  const [secondYearSelections, setSecondYearSelections] = useState<string[]>([]);

  useEffect(() => {
    if (formData.firstYearProgram) {
      setFirstYearSelections(formData.firstYearProgram.split(',').filter(Boolean));
    }
    if (formData.secondYearProgram) {
      setSecondYearSelections(formData.secondYearProgram.split(',').filter(Boolean));
    }
  }, [formData.firstYearProgram, formData.secondYearProgram]);

  return (
    <TabsContent value="program" className="px-6 pb-6">
      <Card>
        <CardHeader>
          <CardTitle>Program Selection *</CardTitle>
          <CardDescription>
            Please select the program you wish to apply for under Management Quota ( Multiple Choices Allowed )
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">B.Tech [First Year] Prog. Code: 131</h3>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="btech-1st-year"
                name="firstYearProgram"
                className="toggles"
                checked={firstYearSelections.length > 0}
                disabled={secondYearSelections.length > 0}
                onCheckedChange={(checked) => {
                  if (checked) {
                    const allSelections = [
                      "CSE-1st Shift",
                      "CSE-2nd Shift",
                      "IT-1st Shift",
                      "IT-2nd Shift",
                      "ECE-1st Shift",
                      "ECE-2nd Shift",
                      "EEE-1st Shift"
                    ];
                    setFirstYearSelections(allSelections);
                    handleFormDataChange("firstYearProgram", allSelections.join(','));
                  } else {
                    setFirstYearSelections([]);
                    handleFormDataChange("firstYearProgram", "");
                  }
                }}
              />
              <Label htmlFor="btech-1st-year" className="cursor-pointer font-medium">
                CSE-1st Shift / CSE-2nd Shift / IT-1st Shift / IT-2nd Shift / ECE-1st Shift / ECE-2nd Shift / EEE-1st Shift
              </Label>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="text-lg font-semibold mb-4">LE to B.Tech [Second Year] Prog. Code: 128/129</h3>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="btech-2nd-year"
                name="secondYearProgram"
                className="toggles"
                checked={secondYearSelections.length > 0}
                disabled={firstYearSelections.length > 0}
                onCheckedChange={(checked) => {
                  if (checked) {
                    const allSelections = [
                      "LE-CSE-1st Shift",
                      "LE-IT-1st Shift",
                      "LE-ECE-1st Shift"
                    ];
                    setSecondYearSelections(allSelections);
                    handleFormDataChange("secondYearProgram", allSelections.join(','));
                  } else {
                    setSecondYearSelections([]);
                    handleFormDataChange("secondYearProgram", "");
                  }
                }}
              />
              <Label htmlFor="btech-2nd-year" className="cursor-pointer font-medium">
                LE-CSE-1st Shift / LE-IT-1st Shift / LE-ECE-1st Shift
              </Label>
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="programme-name">Programme Name *</Label>
                <Input
                  id="programme-name"
                  name="entry.1957259358"
                  placeholder="Enter programme name"
                  value={formData.programmeName}
                  onChange={(e) => handleFormDataChange("programmeName", e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="programme-code">Programme Code *</Label>
                <Input
                  id="programme-code"
                  name="entry.1927345069"
                  placeholder="Enter programme code"
                  value={formData.programmeCode}
                  onChange={(e) => handleFormDataChange("programmeCode", e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="preferred-shift">Preferred Choice of Shift *</Label>
                <Input
                  id="preferred-shift"
                  name="entry.1356345820"
                  placeholder="Enter preferred shift"
                  value={formData.preferredShift}
                  onChange={(e) => handleFormDataChange("preferredShift", e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="application-number">
                  GGSIPU Online Application Form (Registration No.) *
                </Label>
                <Input
                  id="application-number"
                  name="entry.405573426"
                  placeholder="Enter registration number"
                  value={formData.registrationNumber}
                  onChange={(e) => handleFormDataChange("registrationNumber", e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="registration-date">Registration date *</Label>
              <Input
                id="registration-date"
                type="date"
                name="entry.1181297114"
                value={formData.registrationDate}
                onChange={(e) => handleFormDataChange("registrationDate", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="roll-number">NLT(JEE) Application No./CET Roll No.(L.E.) *</Label>
              <Input
                id="roll-number"
                type="text"
                name="entry.1841836427"
                placeholder="Enter roll number"
                value={formData.rollNumber}
                onChange={(e) => handleFormDataChange("rollNumber", e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="rank">NLT(JEE)/CET Rank (L.E.) *</Label>
            <Input
              id="rank"
              type="number"
              name="entry.739115388"
              placeholder="Enter rank"
              value={formData.rank}
              onChange={(e) => handleFormDataChange("rank", e.target.value)}
              required
            />
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button type="button" onClick={nextTab} className="flex items-center gap-2 cursor-pointer">
            Next <ChevronRight className="h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </TabsContent>
  );
};

export default ProgramSelection;