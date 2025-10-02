import { EmptyState } from "@assets/index";
import Button from "@components/Button";
import SvgRecolor from "@components/SVGRecolor";
import { plusIcon } from "@constant/icon";
interface EmptyStateSNI {
  handleModalCreate: () => void;
  toggleModal: (
    key:
      | "delete"
      | "history"
      | "success"
      | "saveProjectSN"
      | "saveRealisasi"
      | "updateSN"
      | "draftRealisasi"
      | "timeline"
  ) => void;
}
const EmptyStateSN: React.FC<EmptyStateSNI> = ({
  handleModalCreate,
  toggleModal,
}) => {
  return (
    <div className="flex flex-col items-center mt-5">
      <img src={EmptyState} className="w-[350px]" />
      <h3 className="text-lg font-semibold mt-4">Belum ada pekerjaan</h3>
      <p className="text-base text-center">
        Tambah pekerjaan terlebih dahulu dengan klik button paling kanan di
        table
      </p>
      <div className="flex gap-4 items-center">
        <div className="w-fit mt-4">
          <Button
            leftIcon={
              <SvgRecolor
                svg={plusIcon}
                color="#ffffff"
                height="20"
                width="20"
              />
            }
            onClick={handleModalCreate}
            title="Tambah Input Rencana"
            type="submit"
            className="bg-[#5E9CD6] font-semibold"
          />
        </div>
        <div className="w-fit mt-4">
          <Button
            leftIcon={
              <svg
                width="24"
                height="25"
                viewBox="0 0 24 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18 5.5L15.586 3.086C15.211 2.7109 14.7024 2.50011 14.172 2.5L6 2.5C5.46957 2.5 4.96086 2.71071 4.58579 3.08579C4.21071 3.46086 4 3.96957 4 4.5L4 20.5C4 21.0304 4.21071 21.5391 4.58579 21.9142C4.96086 22.2893 5.46957 22.5 6 22.5L18 22.5C18.5304 22.5 19.0391 22.2893 19.4142 21.9142C19.7893 21.5391 20 21.0304 20 20.5"
                  stroke="#5E9CD6"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 18.5001H9M21.378 13.1261C21.7764 12.7278 22.0001 12.1875 22.0001 11.6241C22.0001 11.0608 21.7764 10.5205 21.378 10.1221C20.9796 9.72379 20.4394 9.5 19.876 9.5C19.3126 9.5 18.7724 9.72379 18.374 10.1221L14.364 14.1341C14.1262 14.3718 13.9522 14.6655 13.858 14.9881L13.021 17.8581C12.9959 17.9442 12.9944 18.0354 13.0166 18.1222C13.0389 18.2091 13.0841 18.2883 13.1474 18.3517C13.2108 18.4151 13.2901 18.4603 13.3769 18.4825C13.4637 18.5048 13.555 18.5032 13.641 18.4781L16.511 17.6411C16.8337 17.5469 17.1274 17.3729 17.365 17.1351L21.378 13.1261Z"
                  stroke="#5E9CD6"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            }
            onClick={() => {
              toggleModal("history");
            }}
            title="History"
            type="button"
            className="bg-white border border-[#5E9CD6] font-semibold !text-[#5E9CD6]"
          />
        </div>
      </div>
    </div>
  );
};

export default EmptyStateSN;
