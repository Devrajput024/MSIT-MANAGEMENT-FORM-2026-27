import React, { useState } from "react"; // Add useState import
import { TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ChevronLeft, ChevronRight, FileText } from "lucide-react";

interface ReviewAndSubmitProps {
  formData: {
    programSelection: {
      firstYearProgram: string;
      secondYearProgram: string;
      programmeName: string;
      programmeCode: string;
      registrationNumber: string;
      registrationDate: string;
      rollNumber: string;
      rank: string;
    };
    applicant: {
      name: string;
      fatherName: string;
      motherName: string;
      dob: string;
      address: string;
      contact: string;
      email: string;
      category: string;
      // categoryCertificate: string;
      region: string;
    };
    tenth: {
      board: string;
      rollNumber: string;
      yearOfPassing: string;
      subjects: {
        subject1: { name: string; marks: string };
        subject2: { name: string; marks: string };
        subject3: { name: string; marks: string };
        subject4: { name: string; marks: string };
        subject5: { name: string; marks: string };
        subject6: { name: string; marks: string };
      };
      totalMarksObtained: string;
      maximumMarks: string;
      percentage: string;
      // marksheetLink: string;
    };
    twelfth: {
      board: string;
      rollNumber: string;
      yearOfPassing: string;
      subjects: {
        subject1: { name: string; marks: string };
        subject2: { name: string; marks: string };
        subject3: { name: string; marks: string };
        subject4: { name: string; marks: string };
        subject5: { name: string; marks: string };
        subject6: { name: string; marks: string };
      };
      pcmMarks: string;
      pcmPercentage: string;
      totalMarksObtained: string;
      maximumMarks: string;
      percentage: string;
      // marksheetLink: string;
    };
    diploma?: {
      university: string;
      rollNumber: string;
      firstYear: {
        yearOfPassing: string;
        subjects: string;
        maximumMarks: string;
        marksObtained: string;
        percentage: string;
      };
      secondYear: {
        subjects: string;
        maximumMarks: string;
        marksObtained: string;
        percentage: string;
      };
      thirdYear: {
        subjects: string;
        maximumMarks: string;
        marksObtained: string;
        percentage: string;
      };
      aggregate: {
        maximumMarks: string;
        marksObtained: string;
        percentage: string;
      };
      // marksheetLink: string;
    };
    documents: {
      photoLink: string;
      candidateSignatureLink: string;
      parentSignatureLink: string;
    };
    // payment: {
    //   paymentProofLink: string;
    // };
  };
  prevTab: () => void;
  nextTab: () => void;
  handleGeneratePdf: () => void;
}

const ReviewAndSubmit: React.FC<ReviewAndSubmitProps> = ({
  formData,
  prevTab,
  nextTab,
  handleGeneratePdf
}) => {

  const extractDriveId = (driveUrl: string): string => {
    if (!driveUrl) return "";

    let id = "";
    if (driveUrl.includes("/file/d/")) {
      const match = driveUrl.match(/\/file\/d\/([^\/\?]+)/);
      if (match && match[1]) id = match[1];
    } else if (driveUrl.includes("id=")) {
      const match = driveUrl.match(/id=([^&]+)/);
      if (match && match[1]) id = match[1];
    } else {
      try {
        const u = new URL(driveUrl);
        const parts = u.pathname.split('/').filter(Boolean);
        id = parts[parts.length - 1] || "";
      } catch (e) {
        id = "";
      }
    }

    return id;
  };

  const getDriveImageUrl = (driveUrl: string): string => {
    const id = extractDriveId(driveUrl || "");
    if (!id) return driveUrl || "";
    return `/api/image?id=${encodeURIComponent(id)}`;
  };

  const getDriveThumbnailUrl = (driveUrl: string) => {
    const id = extractDriveId(driveUrl || "");
    if (!id) return "";
    return `/api/image?id=${encodeURIComponent(id)}`;
  };

  const ImageWithFallback: React.FC<{ driveLink: string; alt: string; style?: React.CSSProperties }> = ({ driveLink, alt, style }) => {
    const [src, setSrc] = useState<string>(() => getDriveImageUrl(driveLink));
    const [failed, setFailed] = useState(false);

    if (!driveLink) return <p>Not uploaded</p>;

    return (
      <div>
        {!failed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt}
            crossOrigin="anonymous"
            style={style}
            onError={() => {
              // try thumbnail next
              const thumb = getDriveThumbnailUrl(driveLink);
              if (src !== thumb && thumb) {
                setSrc(thumb);
              } else {
                setFailed(true);
              }
            }}
          />
        ) : (
          <div className="flex flex-col">
            <p className="text-xs text-gray-500">Preview unavailable</p>
            <a href={driveLink} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline mt-1">Open original</a>
          </div>
        )}
      </div>
    );
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });
    } catch (e) {
      console.log(e);
      return dateString;
    }
  };

  const formatPrograms = (programsString: string) => {
    if (!programsString) return "";
    return programsString.split(',').join(', ');
  };

  // const extractDriveId = (driveUrl: string): string => {
  //   if (!driveUrl) return "";

  //   let id = "";
  //   if (driveUrl.includes("/file/d/")) {
  //     const match = driveUrl.match(/\/file\/d\/([^\/]+)/);
  //     if (match && match[1]) id = match[1];
  //   } else if (driveUrl.includes("id=")) {
  //     const match = driveUrl.match(/id=([^&]+)/);
  //     if (match && match[1]) id = match[1];
  //   }

  //   return id;
  // };

  // const getDriveImageUrl = (driveUrl: string): string => {
  //   const id = extractDriveId(driveUrl);
  //   if (!id) return "";

  //   return `https://drive.google.com/thumbnail?id=${id}&sz=w200-h200`;
  // };

  // const renderDocument = (link: string, title: string, asImage: boolean = false) => {
  //   if (link.trim().length == 0 || !link.includes("drive.google.com")) {
  //     return <div className="document-preview">
  //       <p className="mb-1 font-medium">{title}:</p>
  //       <p>Not uploaded</p>
  //     </div>
  //   }
  //   if (asImage) {
  //     const imageUrl = getDriveImageUrl(link);

  //     return (
  //       <div className="document-preview">
  //         <p className="mb-1 font-medium">{title}:</p>
  //         <div className="relative border rounded-md overflow-hidden w-[200] h-fit">
  //           <Image
  //             src={imageUrl}
  //             alt={title}
  //             width={200}
  //             height={200}
  //             className="w-full max-w-[200px] h-auto object-contain"
  //             onError={(e) => {
  //               // If image fails to load, show fallback content
  //               const target = e.target as HTMLImageElement;
  //               target.style.display = 'none';
  //               const parent = target.parentElement;
  //               if (parent) {
  //                 const fallback = document.createElement('div');
  //                 fallback.className = 'flex items-center justify-center bg-gray-100 w-full h-full p-4 text-center';
  //                 fallback.style.minHeight = '120px';
  //                 fallback.innerHTML = `
  //                   <div>
  //                     <p class="text-xs text-gray-500">Preview unavailable</p>
  //                     <a 
  //                       href="${link}" 
  //                       target="_blank"
  //                       rel="noopener noreferrer"
  //                       class="text-xs text-blue-600 hover:text-blue-800 underline flex items-center justify-center gap-1 mt-2"
  //                     >
  //                       Open in Drive
  //                     </a>
  //                   </div>
  //                 `;
  //                 parent.appendChild(fallback);
  //               }
  //             }}
  //           />
  //         </div>
  //         <a
  //           href={link}
  //           target="_blank"
  //           rel="noopener noreferrer"
  //           id="view_original_document"
  //           className="text-xs text-blue-600 hover:text-blue-800 underline flex items-center gap-1 mt-1"
  //         >
  //           View original <ExternalLink className="h-2 w-2" />
  //         </a>
  //       </div>
  //     );
  //   }

  //   // Return link for documents that don't need image preview
  //   return (
  //     <a
  //       href={link}
  //       target="_blank"
  //       rel="noopener noreferrer"
  //       className="text-blue-600 hover:text-blue-800 underline flex items-center gap-1"
  //     >
  //       View {title} <ExternalLink className="h-3 w-3" />
  //     </a>
  //   );
  // };

  return (
    <TabsContent value="review" className="px-6 pb-6">
      <Card>
        <CardHeader>
          <CardTitle>Review & PDF</CardTitle>
          <CardDescription>Please review your information before submitting</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6" id="download">
          <div className="w-full" id="page1">
            <div>
              <h3 className="text-lg font-semibold mb-2">Program Selection</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  {formData.programSelection.firstYearProgram && <p><strong>First Year Programs:</strong> {formatPrograms(formData.programSelection.firstYearProgram)}</p>}
                  {formData.programSelection.secondYearProgram && <p><strong>Second Year Programs:</strong> {formatPrograms(formData.programSelection.secondYearProgram)}</p>}
                  <p><strong>Programme Name:</strong> {formData.programSelection.programmeName}</p>
                  <p><strong>Programme Code:</strong> {formData.programSelection.programmeCode}</p>
                  <p><strong>GGSIPU Online Application Form (Registration No.):</strong> {formData.programSelection.registrationNumber}</p>
                </div>
                <div>
                  <p><strong>Registration Date:</strong> {formData.programSelection.registrationDate}</p>
                  <p><strong>NLT(JEE)/CET Roll No.(L.E.):</strong> {formData.programSelection.rollNumber}</p>
                  <p><strong>NLT(JEE)/CET Rank (L.E.) :</strong> {formData.programSelection.rank}</p>
                </div>
              </div>
            </div>

            <Separator className="my-5" />

            <div>
              <h3 className="text-lg font-semibold mb-2">Applicant Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="flex items-start gap-4">
                    <div>
                      <p><strong>Candidate Name:</strong> {formData.applicant.name}</p>
                      <p><strong>{`Father's Name:`}</strong> {formData.applicant.fatherName}</p>
                      <p><strong>{`Mother's Name:`}</strong> {formData.applicant.motherName}</p>
                      <p><strong>Date of Birth:</strong> {formatDate(formData.applicant.dob)}</p>
                      <p><strong>Category:</strong> {formData.applicant.category}</p>
                      {/* <div className="py-2"> {renderDocument(formData.applicant.categoryCertificate, "Caste/Category Certificate, if belongs to reverse category/reserved seat", true)}</div> */}
                    </div>
                  </div>
                </div>
                <div>
                  <p><strong>Postal Address:</strong> {formData.applicant.address}</p>
                  <p><strong>Mobile Number:</strong> {formData.applicant.contact}</p>
                  <p><strong>Email Address:</strong> {formData.applicant.email}</p>
                  <p><strong>Region:</strong> {formData.applicant.region}</p>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          <div id="page2">
            <h3 className="text-lg font-semibold mb-2" >Educational Qualifications</h3>
            <div className="text-sm">
              <h4 className="font-medium mt-2">Class X</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                <p><strong>Board:</strong> {formData.tenth.board}</p>
                <p><strong>Roll Number:</strong> {formData.tenth.rollNumber}</p>
                <p><strong>Year of Passing:</strong> {formData.tenth.yearOfPassing}</p>
              </div>

              <div className="mt-2">
                <p className="font-medium">Subject-wise Marks</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-1">
                  <p><strong>{formData.tenth.subjects.subject1.name}:</strong> {formData.tenth.subjects.subject1.marks}</p>
                  <p><strong>{formData.tenth.subjects.subject2.name}:</strong> {formData.tenth.subjects.subject2.marks}</p>
                  <p><strong>{formData.tenth.subjects.subject3.name}:</strong> {formData.tenth.subjects.subject3.marks}</p>
                  <p><strong>{formData.tenth.subjects.subject4.name}:</strong> {formData.tenth.subjects.subject4.marks}</p>
                  <p><strong>{formData.tenth.subjects.subject5.name}:</strong> {formData.tenth.subjects.subject5.marks}</p>
                  <p><strong>{formData.tenth.subjects.subject6.name}:</strong> {formData.tenth.subjects.subject6.marks}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-2">
                <p className="self-end pb-5"><strong>Total Marks:</strong> {formData.tenth.totalMarksObtained} / {formData.tenth.maximumMarks}</p>
                <p className="self-end pb-5"><strong>Percentage:</strong> {formData.tenth.percentage}%</p>
              </div>
              {/* <div className="py-2">{renderDocument(formData.tenth.marksheetLink, "10th Marksheet and Passing Certificate", true)}</div> */}

              <h4 className="font-medium mt-4">Class XII</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                <p><strong>Board:</strong> {formData.twelfth.board}</p>
                <p><strong>Roll Number:</strong> {formData.twelfth.rollNumber}</p>
                <p><strong>Year of Passing:</strong> {formData.twelfth.yearOfPassing}</p>
              </div>

              <div className="mt-2">
                <p className="font-medium">Subject-wise Marks</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-1">
                  <p><strong>{formData.twelfth.subjects.subject1.name}:</strong> {formData.twelfth.subjects.subject1.marks}</p>
                  <p><strong>{formData.twelfth.subjects.subject2.name}:</strong> {formData.twelfth.subjects.subject2.marks}</p>
                  <p><strong>{formData.twelfth.subjects.subject3.name}:</strong> {formData.twelfth.subjects.subject3.marks}</p>
                  <p><strong>{formData.twelfth.subjects.subject4.name}:</strong> {formData.twelfth.subjects.subject4.marks}</p>
                  <p><strong>{formData.twelfth.subjects.subject5.name}:</strong> {formData.twelfth.subjects.subject5.marks}</p>
                  <p><strong>{formData.twelfth.subjects.subject6.name}:</strong> {formData.twelfth.subjects.subject6.marks}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-2">
                <p className="self-end pb-5"><strong>PCM Marks:</strong> {formData.twelfth.pcmMarks}</p>
                <p className="self-end pb-5"><strong>PCM Percentage:</strong> {formData.twelfth.pcmPercentage}%</p>
                <p><strong>Total Marks:</strong> {formData.twelfth.totalMarksObtained} / {formData.twelfth.maximumMarks}</p>
                <p><strong>Percentage:</strong> {formData.twelfth.percentage}%</p>
              </div>
              {/* <div className="py-2">{renderDocument(formData.twelfth.marksheetLink, "12th Marksheet and Passing Certificate ( Both sides )", true)}</div> */}

              {formData.diploma?.university && (
                <>
                  <h4 className="font-medium mt-4">Diploma / B.Sc. Degree (Lateral Entry)</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <p><strong>University:</strong> {formData.diploma.university}</p>
                    <p><strong>Roll Number:</strong> {formData.diploma.rollNumber}</p>
                  </div>

                  <div className="mt-3">
                    <h5 className="font-medium mb-1">First Year</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <p><strong>Year of Passing:</strong> {formData.diploma.firstYear.yearOfPassing}</p>
                      <p><strong>Subjects:</strong> {formData.diploma.firstYear.subjects}</p>
                      <p><strong>Marks Obtained:</strong> {formData.diploma.firstYear.marksObtained} / {formData.diploma.firstYear.maximumMarks}</p>
                      <p><strong>Percentage:</strong> {formData.diploma.firstYear.percentage}%</p>
                    </div>

                    <h5 className="font-medium mb-1 mt-3">Second Year</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <p><strong>Subjects:</strong> {formData.diploma.secondYear.subjects}</p>
                      <p><strong>Marks Obtained:</strong> {formData.diploma.secondYear.marksObtained} / {formData.diploma.secondYear.maximumMarks}</p>
                      <p><strong>Percentage:</strong> {formData.diploma.secondYear.percentage}%</p>
                    </div>

                    <h5 className="font-medium mb-1 mt-3">Third Year</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <p><strong>Subjects:</strong> {formData.diploma.thirdYear.subjects}</p>
                      <p><strong>Marks Obtained:</strong> {formData.diploma.thirdYear.marksObtained} / {formData.diploma.thirdYear.maximumMarks}</p>
                      <p><strong>Percentage:</strong> {formData.diploma.thirdYear.percentage}%</p>
                    </div>

                    <h5 className="font-medium mb-1 mt-3">Aggregate</h5>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                      <p className="self-end pb-5"><strong>Marks Obtained:</strong> {formData.diploma.aggregate.marksObtained} / {formData.diploma.aggregate.maximumMarks}</p>
                      <p className="self-end pb-5"><strong>Percentage:</strong> {formData.diploma.aggregate.percentage}%</p>
                    </div>

                    {/* <div>{renderDocument(formData.diploma.marksheetLink, "Diploma Marksheet of all semester examinations and Passing Certificate (for Lateral Entry)", true)}</div> */}
                  </div>
                </>
              )}
            </div>
          </div>

          <Separator />

          <div className="w-full" id="page3">
            <div>
              <h3 className="text-lg font-semibold mb-2">Document Uploads</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6 text-sm">
                {/* Candidate Photo (link only) */}
                <div>
                  <p className="mb-1 font-medium">Candidate Photo:</p>
                  {formData.documents?.photoLink ? (
                    <a href={formData.documents.photoLink} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline">Open original</a>
                  ) : (
                    <p>Not uploaded</p>
                  )}
                </div>

                {/* Candidate Signature (link only) */}
                <div>
                  <p className="mb-1 font-medium">Candidate Signature:</p>
                  {formData.documents?.candidateSignatureLink ? (
                    <a href={formData.documents.candidateSignatureLink} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline">Open original</a>
                  ) : (
                    <p>Not uploaded</p>
                  )}
                </div>

                {/* Parent Signature (link only) */}
                <div>
                  <p className="mb-1 font-medium">Parent Signature:</p>
                  {formData.documents?.parentSignatureLink ? (
                    <a href={formData.documents.parentSignatureLink} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline">Open original</a>
                  ) : (
                    <p>Not uploaded</p>
                  )}
                </div>
              </div>
            </div>

            <Separator className="my-5" />

            {/* <div>
              <h3 className="text-lg font-semibold mb-2">Payment</h3>
              <div className="max-w-xs">
                {renderDocument(formData.payment.paymentProofLink, "Payment Receipt", true)}
              </div>
            </div> */}

            <div className="bg-amber-50 p-4 rounded-lg border border-amber-200 mt-6">
              <p className="text-amber-700 text-sm font-medium text-justify">
                Do generate PDF here, it will be required on next steps. (Annexure-1)
              </p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col sm:flex-row gap-4 justify-between">
          <Button type="button" variant="outline" onClick={prevTab} className="flex items-center gap-2 cursor-pointer w-full sm:w-auto">
            <ChevronLeft className="h-4 w-4" /> Previous
          </Button>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Button
              type="button"
              onClick={handleGeneratePdf}
              className="bg-green-600 hover:bg-green-700 flex items-center gap-2 w-full sm:w-auto cursor-pointer"
            >
              <FileText className="h-4 w-4" /> Generate PDF
            </Button>
            <Button
              type="button"
              onClick={nextTab}
              className="bg-blue-600 hover:bg-blue-700 flex items-center gap-2 w-full sm:w-auto cursor-pointer"
            >
              Next <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardFooter>
      </Card>
    </TabsContent>
  );
};

export default ReviewAndSubmit;