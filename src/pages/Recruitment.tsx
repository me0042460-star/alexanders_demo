import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import ImageUploadField from "@/components/recruitment/ImageUploadField";
import { COMMITTEES } from "@/data/site";
import { submitRecruitmentApplication } from "@/lib/recruitmentApi";
import {
  ACADEMIC_YEARS,
  recruitmentSchema,
  type RecruitmentFormValues,
} from "@/lib/recruitmentSchema";

const defaultValues: Partial<RecruitmentFormValues> = {
  fullName: "",
  phone: "",
  email: "",
  university: "",
  faculty: "",
  academicYear: "",
  city: "",
  dateOfBirth: "",
  gender: undefined,
  nationalId: "",
  primaryCommittee: "",
  secondaryCommittee: "",
  hasPreviousActivities: undefined,
  previousActivitiesDetails: "",
  motivation: "",
};

export default function Recruitment() {
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<RecruitmentFormValues>({
    resolver: zodResolver(recruitmentSchema),
    defaultValues,
    mode: "onBlur",
  });

  const { setValue, getValues } = form;

  const hasPreviousActivities = form.watch("hasPreviousActivities");
  const primaryCommittee = form.watch("primaryCommittee");
  const isSubmitting = form.formState.isSubmitting;

  useEffect(() => {
    const secondaryCommittee = getValues("secondaryCommittee");
    if (primaryCommittee && secondaryCommittee === primaryCommittee) {
      setValue("secondaryCommittee", "", { shouldValidate: false, shouldDirty: true });
    }
  }, [primaryCommittee, getValues, setValue]);

  useEffect(() => {
    if (!isSuccess) return;

    const timer = window.setTimeout(() => {
      navigate("/");
    }, 6000);

    return () => window.clearTimeout(timer);
  }, [isSuccess, navigate]);

  const onSubmit = async (values: RecruitmentFormValues) => {
    setSubmitError(null);

    try {
      await submitRecruitmentApplication(values);
      setIsSuccess(true);
      form.reset(defaultValues);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Submission failed.");
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-32 pb-16">
          <section className="container-soft mx-auto w-full max-w-4xl lg:max-w-none">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="rounded-[2rem] border border-border bg-card/70 p-10 text-center shadow-soft backdrop-blur-sm lg:p-14"
            >
              <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-full bg-primary/10 text-primary">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold mb-4">Application Submitted</h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Your application has been submitted successfully. Thank you for your interest in
                joining Alexanders. We will review your application and contact you if you are
                selected for the next stage.
              </p>
              <Button asChild size="lg" className="rounded-full px-8">
                <Link to="/">
                  Return to Homepage
                  <ArrowLeft className="h-5 w-5" />
                </Link>
              </Button>
              <p className="mt-4 text-sm text-muted-foreground">
                You will be redirected automatically in a few seconds.
              </p>
            </motion.div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-16">
        <section className="container-soft mx-auto w-full max-w-4xl lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-10"
          >
            <span className="text-xs font-bold tracking-[0.3em] text-primary uppercase">
              Recruitment
            </span>
            <h1 className="text-4xl lg:text-6xl font-bold mt-4 mb-4">
              Join the <span className="text-gradient">Alexanders</span> Family
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl lg:max-w-none">
              Complete the application form below to apply for membership. Required fields are
              marked and must be filled before submission.
            </p>
          </motion.div>

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-8"
              noValidate
            >
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="rounded-[2rem] border border-border bg-card/70 p-6 shadow-soft backdrop-blur-sm lg:p-8"
              >
                <h2 className="text-2xl font-bold mb-6">Section 1: Basic Information</h2>
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2 xl:col-span-3">
                        <FormLabel>Full Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your full name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number *</FormLabel>
                        <FormControl>
                          <Input placeholder="01xxxxxxxxx" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address *</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="name@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="university"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>University *</FormLabel>
                        <FormControl>
                          <Input placeholder="University name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="faculty"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Faculty / College *</FormLabel>
                        <FormControl>
                          <Input placeholder="Faculty or college" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="academicYear"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Academic Year *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select academic year" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {ACADEMIC_YEARS.map((year) => (
                              <SelectItem key={year} value={year}>
                                {year}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>City / Governorate *</FormLabel>
                        <FormControl>
                          <Input placeholder="City or governorate" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="dateOfBirth"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Date of Birth *</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="gender"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Gender *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="nationalId"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2 xl:col-span-3">
                        <FormLabel>National ID Number *</FormLabel>
                        <FormControl>
                          <Input placeholder="14-digit national ID" maxLength={14} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </motion.section>

              <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="rounded-[2rem] border border-border bg-card/70 p-6 shadow-soft backdrop-blur-sm lg:p-8"
              >
                <h2 className="text-2xl font-bold mb-6">Section 2: Identity Verification</h2>
                <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
                  <FormField
                    control={form.control}
                    name="idFront"
                    render={({ field, fieldState }) => (
                      <FormItem>
                        <FormControl>
                          <ImageUploadField
                            id="idFront"
                            label="National ID Card Front Side *"
                            value={field.value}
                            onChange={field.onChange}
                            error={fieldState.error?.message}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="idBack"
                    render={({ field, fieldState }) => (
                      <FormItem>
                        <FormControl>
                          <ImageUploadField
                            id="idBack"
                            label="National ID Card Back Side *"
                            value={field.value}
                            onChange={field.onChange}
                            error={fieldState.error?.message}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>
              </motion.section>

              <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="rounded-[2rem] border border-border bg-card/70 p-6 shadow-soft backdrop-blur-sm lg:p-8"
              >
                <h2 className="text-2xl font-bold mb-6">Section 3: Committee Selection</h2>
                <div className="grid gap-5 md:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="primaryCommittee"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Primary Committee *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select primary committee" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {COMMITTEES.map((committee) => (
                              <SelectItem key={committee.slug} value={committee.slug}>
                                {committee.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="secondaryCommittee"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Secondary Committee *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select secondary committee" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {COMMITTEES.filter(
                              (committee) => committee.slug !== form.watch("primaryCommittee"),
                            ).map((committee) => (
                              <SelectItem key={committee.slug} value={committee.slug}>
                                {committee.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </motion.section>

              <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="rounded-[2rem] border border-border bg-card/70 p-6 shadow-soft backdrop-blur-sm lg:p-8"
              >
                <h2 className="text-2xl font-bold mb-2">Section 4: Previous Activities</h2>
                <p className="text-sm text-muted-foreground mb-6">Optional</p>

                <FormField
                  control={form.control}
                  name="hasPreviousActivities"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Have you previously participated in any volunteering activities, student
                        organizations, student families, clubs, or community initiatives?
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          value={field.value}
                          className="flex flex-wrap gap-4 pt-2"
                        >
                          <FormItem className="flex items-center gap-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="yes" id="activities-yes" />
                            </FormControl>
                            <FormLabel htmlFor="activities-yes" className="font-normal">
                              Yes
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center gap-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="no" id="activities-no" />
                            </FormControl>
                            <FormLabel htmlFor="activities-no" className="font-normal">
                              No
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {hasPreviousActivities === "yes" ? (
                  <FormField
                    control={form.control}
                    name="previousActivitiesDetails"
                    render={({ field }) => (
                      <FormItem className="mt-5">
                        <FormLabel>
                          Please mention the organization(s) and briefly describe your experience.
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            rows={5}
                            placeholder="Describe your previous volunteering or community experience"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ) : null}
              </motion.section>

              <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="rounded-[2rem] border border-border bg-card/70 p-6 shadow-soft backdrop-blur-sm lg:p-8"
              >
                <h2 className="text-2xl font-bold mb-2">Section 5: Motivation Question</h2>
                <p className="text-sm text-muted-foreground mb-6">Optional</p>

                <FormField
                  control={form.control}
                  name="motivation"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Why would you like to become part of the Alexanders family?</FormLabel>
                      <FormControl>
                        <Textarea
                          rows={6}
                          placeholder="Share your motivation for joining Alexanders"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </motion.section>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="rounded-[2rem] border border-primary/20 bg-primary/5 p-6 lg:p-8"
              >
                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-primary mt-1 shrink-0" />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    All submitted information is used solely for recruitment and identity verification
                    purposes within Alexanders. Personal information and uploaded documents will be
                    handled securely and will not be shared with third parties.
                  </p>
                </div>
              </motion.div>

              {submitError ? (
                <div className="rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                  {submitError}
                </div>
              ) : null}

              <div className="flex flex-wrap items-center gap-4">
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="rounded-full px-10 h-14 text-base font-bold"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Application"
                  )}
                </Button>
                <Button asChild type="button" variant="outline" size="lg" className="rounded-full px-8 h-14">
                  <Link to="/">Cancel</Link>
                </Button>
              </div>
            </form>
          </Form>
        </section>
      </main>
      <Footer />
    </div>
  );
}
