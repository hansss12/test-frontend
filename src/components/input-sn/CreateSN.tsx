import Button from "@components/Button";
import CreateProjectSNFormInput from "@components/CreateProjectSNForm";
import { CreateProjectSNForm, ProjectSNDetailI } from "@interfaces/input-sn";
import { useGetDetailProjectSNQuery } from "@services/modules/input-sn";
import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";
interface EmptyStateSNI {
  handleModalCreate: () => void;
  daerah: string | null;
  form: CreateProjectSNForm[];
  setIsDisable: React.Dispatch<React.SetStateAction<boolean>>;
  setForm: React.Dispatch<React.SetStateAction<CreateProjectSNForm[]>>;
  id: string | undefined;
  isDisable: boolean;
  setSelectedProject: (
    value: React.SetStateAction<ProjectSNDetailI | undefined>
  ) => void;
  handleSubmit: () => Promise<void>;
  setSelectedName: (value: React.SetStateAction<string>) => void;
  setSelectedId: (value: React.SetStateAction<string>) => void;
  handleSubmitUpdate: () => Promise<void>
  type: "update" | "create"
  selectedId: string
  setStepUpsertSN: React.Dispatch<React.SetStateAction<"PROGRESS" | "FORM">>
}
const CreateSNModal: React.FC<EmptyStateSNI> = ({
  daerah,
  form,
  setForm,
  setIsDisable,
  id,
  isDisable,
  handleSubmit,
  handleSubmitUpdate,
  type,
  selectedId,
  setStepUpsertSN
}) => {
  const { data } = useGetDetailProjectSNQuery(
    selectedId, { skip: !selectedId }
  );
  useEffect(() => {
    if (data?.data) {
      const {
        updatedAt,
        createdAt,
        createdBy,
        updatedBy,
        lastStatusRealisasi,
        ...rest
      } = data?.data;
      setForm([
        {
          ...rest,
          parentId: Number(id),
          rencanaJasaHukum: Number(rest.rencanaJasaHukum),
        },
      ]);
    }
  }, [data?.data]);

  return (
    <div className="flex flex-col min-w-[1000px]">
      <div className="flex items-center gap-4 p-4 border-b border-[#D9D9D9]">
        <ArrowLeft
          size={20}
          onClick={() => {
            setStepUpsertSN("PROGRESS")
          }}
          className="cursor-pointer"
        />
        <p className="font-bold text-xl">Input Rencana · {daerah}</p>
      </div>
      <div
        className={`flex justify-between cursor-pointer bg-[#E8F4FF] py-3 px-6 w-full border-b border-[#D9D9D9]`}
      >
        <div className="flex items-center gap-2">
          <p className="font-bold">{daerah} •</p>
          <p className="font-light text-base">Nilai RKA: 70.699.057.529</p>
        </div>
      </div>
      <div className="flex flex-col max-h-[65vh] overflow-auto">
        {form.map((el, i) => {
          return (
            <CreateProjectSNFormInput
              form={form}
              setIsDisable={setIsDisable}
              item={el}
              setForm={setForm}
              i={i}
              id={Number(selectedId)}
            />
          );
        })}
      </div>
      <div className={`flex justify-end gap-4 place-items-end h-full p-4`}>
        <div className="w-fit h-fit">
          <Button
            onClick={() => {
              setForm([
                {
                  parentId: Number(id),
                  judulPekerjaan: "",
                  luas: NaN,
                  rencanaJasaHukum: NaN,
                  rencanaJasaHukumDateAt: "",
                  termin1: NaN,
                  termin1DateAt: "",
                  termin2: NaN,
                  termin2DateAt: "",
                  termin3: NaN,
                  termin3DateAt: "",
                  bphtb: NaN,
                  bphtbDateAt: "",
                },
              ]);
              if (type === "create") {
                void handleSubmit();
                setStepUpsertSN("PROGRESS")
              } else if (type === "update") {
                void handleSubmitUpdate()
                setStepUpsertSN("PROGRESS")
              }
            }}
            title="Simpan"
            disabled={isDisable}
            type="button"
            className="bg-[#5E9CD6] font-semibold !text-white"
          />
        </div>
      </div>
    </div>
  );
};

export default CreateSNModal;
