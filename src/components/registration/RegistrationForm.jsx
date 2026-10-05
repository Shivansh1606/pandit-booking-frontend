/* eslint-disable react/prop-types */
import { CheckCircle2, FileCheck2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export default function RegistrationForm({ formData, handleSubmit, handleChange, rawLanguages, setRawLanguages, rawPoojaTypes, setRawPoojaTypes, updateListField, handleAvailabilityToggle, identityKind, setIdentityKind, hasIdentityDocument, identityFile, setIdentityFile, setCertificateFile, isSubmitting }) {
  return (<form className="flow-form registration-form space-y-7" onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="pandit-name">Full name</Label>
                  <Input disabled={isSubmitting} id="pandit-name" value={formData.name} readOnly className="h-11 bg-slate-50" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pandit-experience">Experience in years</Label>
                  <Input disabled={isSubmitting} id="pandit-experience" type="number" min="0" max="70" value={formData.experience} onChange={(event) => handleChange("experience", event.target.value)} required placeholder="e.g. 8" className="h-11" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pandit-email">Contact email <span className="text-slate-400">(optional)</span></Label>
                  <Input disabled={isSubmitting} id="pandit-email" type="email" autoComplete="email" value={formData.email} onChange={(event) => handleChange("email", event.target.value)} placeholder="you@example.com" className="h-11" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pandit-phone">Phone number</Label>
                  <Input disabled={isSubmitting} id="pandit-phone" type="tel" autoComplete="tel" value={formData.phone} onChange={(event) => handleChange("phone", event.target.value)} required pattern="[+]?[0-9 ]{10,15}" placeholder="+91 98765 43210" className="h-11" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="pandit-location">Primary service city</Label>
                  <Input disabled={isSubmitting} id="pandit-location" value={formData.location} onChange={(event) => handleChange("location", event.target.value)} required placeholder="e.g. Ghaziabad" className="h-11" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="pandit-description">Professional introduction</Label>
                <Textarea disabled={isSubmitting} id="pandit-description" value={formData.description} onChange={(event) => handleChange("description", event.target.value)} required minLength={40} maxLength={600} placeholder="Describe your experience, ritual knowledge and how you guide families..." className="min-h-32" />
                <p className="text-right text-xs text-slate-500">{formData.description.length}/600</p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="pandit-languages">Languages</Label>
                  <Input disabled={isSubmitting} id="pandit-languages" value={rawLanguages} onChange={(event) => { setRawLanguages(event.target.value); updateListField("languages", event.target.value); }} required placeholder="Hindi, Sanskrit" className="h-11" />
                  <p className="text-xs text-slate-500">Separate multiple languages with commas.</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pandit-pujas">Puja specialisations</Label>
                  <Input disabled={isSubmitting} id="pandit-pujas" value={rawPoojaTypes} onChange={(event) => { setRawPoojaTypes(event.target.value); updateListField("pooja_types", event.target.value); }} required placeholder="Hawan, Griha Pravesh" className="h-11" />
                  <p className="text-xs text-slate-500">Separate multiple services with commas.</p>
                </div>
              </div>

              <fieldset>
                <legend className="text-sm font-medium text-slate-900">Weekly availability</legend>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {days.map((day) => (
                    <label key={day} className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-3 text-sm text-slate-700">
                      <input type="checkbox" disabled={isSubmitting} checked={formData.availability.includes(day)} onChange={() => handleAvailabilityToggle(day)} className="h-4 w-4 accent-orange-600" />
                      {day}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="rounded-2xl border border-orange-100 bg-orange-50/60 p-5 shadow-sm sm:p-6">
                <div className="flex items-start gap-3"><FileCheck2 className="mt-0.5 h-6 w-6 text-orange-600" /><div><h3 className="font-bold text-slate-900">Verification documents</h3><p className="mt-1 text-sm leading-6 text-slate-600">Upload a PDF, JPG or PNG up to 5 MB. If using Aadhaar, please upload a masked copy.</p></div></div>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="identity-kind">Identity proof type</Label>
                    <select disabled={isSubmitting} id="identity-kind" value={identityKind} onChange={(event) => setIdentityKind(event.target.value)} className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm shadow-sm focus:border-orange-500 focus:outline-none">
                      <option value="masked_aadhaar">Masked Aadhaar</option><option value="voter_id">Voter ID</option><option value="driving_licence">Driving licence</option><option value="passport">Passport</option><option value="other">Other government ID</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="identity-file">Identity proof {!hasIdentityDocument && <span className="text-red-600">*</span>}</Label>
                    <Input disabled={isSubmitting} id="identity-file" type="file" accept=".pdf,.jpg,.jpeg,.png" required={!hasIdentityDocument} onChange={(event) => setIdentityFile(event.target.files?.[0] || null)} className="h-11 bg-white file:mr-3 file:border-0 file:bg-transparent file:text-sm file:font-semibold file:text-orange-700" />
                    {hasIdentityDocument && !identityFile && <p className="text-xs font-medium text-green-700">Identity proof already uploaded. Choose a file only to replace it and request another review.</p>}
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="certificate-file">Pandit training / qualification certificate <span className="text-slate-400">(optional)</span></Label>
                    <Input disabled={isSubmitting} id="certificate-file" type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(event) => setCertificateFile(event.target.files?.[0] || null)} className="h-11 bg-white file:mr-3 file:border-0 file:bg-transparent file:text-sm file:font-semibold file:text-orange-700" />
                  </div>
                </div>
                <p className="mt-4 flex items-center gap-2 text-xs text-slate-500"><Upload className="h-4 w-4" />Documents are private and accessible only to you and authorised reviewers.</p>
              </div>

              <label className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                <input type="checkbox" required className="mt-1 h-4 w-4 rounded border-slate-300 accent-orange-600" />
                I confirm that the information provided is accurate and can be reviewed during the verification process.
              </label>

              <Button type="submit" disabled={isSubmitting} className="h-12 w-full bg-orange-600 text-base text-white shadow-sm hover:bg-orange-700">
                <CheckCircle2 className="h-4 w-4" />{isSubmitting ? "Submitting..." : "Submit Pandit profile"}
              </Button>
            </form>);
}
